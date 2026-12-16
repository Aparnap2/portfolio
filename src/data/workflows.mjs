// Six cross-industry workflows, each decomposed into the same seven stages.
//
// The stage names and order are fixed and are asserted by the data check:
//   1. Incoming data
//   2. Initial processing
//   3. Extraction / classification
//   4. Deterministic validation
//   5. Business rules
//   6. Human approval
//   7. Final action / integration
//
// Nothing here describes a deployment, a client, or a measured outcome. Each
// failure/recovery pair describes how the stage is designed to behave when it
// breaks, not what has been observed in a live system.

export const workflows = [
  {
    slug: 'invoice-processing',
    name: 'Invoice processing',
    industry: 'Finance & accounting',
    summary:
      'Vendor invoices become validated, approved postings, with the arithmetic computed in code and exceptions held for a person.',
    input:
      'Vendor invoices as scanned PDFs, digital PDFs, and email attachments, arriving in a shared inbox or drop folder.',
    output:
      'Approved invoices posted to the accounting system, each with its source document, validation results, and approval record.',
    human:
      'A reviewer approves, corrects, or rejects each invoice before posting; no payment instruction is produced without that approval.',
    stages: [
      {
        name: 'Incoming data',
        detail:
          'Invoices arrive as scans, digital PDFs, and email attachments. Each file is registered as a receipt with its sender, arrival time, and hash before any parsing happens.',
        system: 'Intake listener, object store, and receipt table',
        failure:
          'The same invoice is delivered twice, or a retry re-posts a file that was already registered.',
        recovery:
          'Receipts are keyed on supplier, invoice number, and file hash. A duplicate is linked to the original receipt and stops before extraction, so nothing is processed twice.',
      },
      {
        name: 'Initial processing',
        detail:
          'File type is detected, pages are split, and scanned pages go through OCR. Digital PDFs keep their embedded text and skip OCR entirely.',
        system: 'Format sniffer and OCR service',
        failure:
          'OCR returns low confidence on a skewed or faded page, so the printed total cannot be read reliably.',
        recovery:
          'A page below the confidence threshold marks the document as needing review. The original page stays attached so a reviewer can read or retype the total instead of trusting the OCR output.',
      },
      {
        name: 'Extraction / classification',
        detail:
          'The model extracts supplier, invoice number, dates, line items, tax, and totals into a schema, and classifies the document as an invoice, credit note, or statement.',
        system: 'Schema-constrained extraction over an LLM',
        failure:
          'The model returns a field that is not on the document, or invents a plausible supplier name that does not match the letterhead.',
        recovery:
          'Every extracted field must cite the page region it came from. A field with no supporting span is dropped, and the record is downgraded to needing review rather than kept with a guessed value.',
      },
      {
        name: 'Deterministic validation',
        detail:
          'Code, not the model, checks that line items sum to the subtotal, tax matches the stated rate, the total matches the printed total, dates parse, currency is known, and the supplier exists in master data.',
        system: 'Deterministic validator with exact decimal arithmetic',
        failure:
          'The printed total and the computed total disagree because of a discount line or a rounding convention the validator does not know about.',
        recovery:
          'The record is held with both figures shown side by side and the failing rule named. Validation fails closed, so no posting instruction is produced from a disagreement.',
      },
      {
        name: 'Business rules',
        detail:
          'Policy checks run: purchase-order match, three-way match against goods receipt, duplicate-invoice window, approval thresholds by amount, and whether supplier bank details changed since the last payment.',
        system: 'Rules engine over purchase and supplier master data',
        failure:
          'An invoice has no purchase order, or the supplier bank details changed shortly before the invoice arrived.',
        recovery:
          'No-PO invoices route to an exception queue with the missing reference. A bank-detail change forces a separate verification step and blocks the payment file until that verification is recorded by a person.',
      },
      {
        name: 'Human approval',
        detail:
          'A reviewer sees the extracted fields, the source region for each field, the validation results, and the rule outcomes in one view, then approves, corrects, or rejects with a reason.',
        system: 'Review console and approval state machine',
        failure:
          'The reviewer approves a record that another reviewer has since corrected, so the approval refers to a version that no longer exists.',
        recovery:
          'Approval binds to a record version. A version mismatch rejects the approval, reopens the record, and requires a fresh decision from the reviewer.',
      },
      {
        name: 'Final action / integration',
        detail:
          'On approval the invoice is posted to the accounting system, the document is filed against the supplier record, and an audit entry records who approved it and which rules ran.',
        system: 'ERP adapter and audit log',
        failure:
          'The accounting system rejects the posting after approval, for example because the period is closed or the supplier code was removed.',
        recovery:
          'The rejection is recorded against the approval and the invoice returns to exceptions with the system error attached. Nothing retries until the underlying error is resolved.',
      },
    ],
  },
  {
    slug: 'contract-review',
    name: 'Contract review',
    industry: 'Legal & contracts',
    summary:
      'Counterparty drafts are read against a playbook, with deviations extracted, validated, and put in front of counsel rather than decided by a model.',
    input:
      'Draft agreements in Word and PDF, redlines exchanged by email, and the playbook version that applies to the deal.',
    output:
      'A deviation report with the clause text behind each finding, a redline for counsel to sign off, and the agreed positions recorded in the contract system.',
    human:
      'Legal counsel accepts, rejects, or edits every deviation and signs off on the redline; the model never produces a legal position on its own.',
    stages: [
      {
        name: 'Incoming data',
        detail:
          'Counterparty drafts and redlines arrive as Word files, PDFs, and email threads. Each version is stored with its sender, timestamp, and a content hash so versions cannot be confused by filename.',
        system: 'Intake folder and versioned document store',
        failure:
          'Two versions arrive with the same filename, or a signature page is sent as a separate scan.',
        recovery:
          'Version identity comes from the content hash, not the filename. A separate signature page is attached to the deal record and flagged so counsel places it deliberately.',
      },
      {
        name: 'Initial processing',
        detail:
          'Documents are normalized to text with layout preserved, split into sections and schedules, and read for parties, effective date, governing law, and language.',
        system: 'Document parser and section splitter',
        failure:
          'A multi-column PDF interleaves two clauses, so the extracted text mixes sentences from unrelated sections.',
        recovery:
          'Layout confidence below threshold sends the section to human reading. Interleaved text is never auto-classified, because a clause read out of order changes its meaning.',
      },
      {
        name: 'Extraction / classification',
        detail:
          'Defined terms, obligations, notice periods, liability caps, termination rights, and data-protection clauses are extracted, then classified against the playbook clause taxonomy.',
        system: 'Schema-constrained extraction and clause taxonomy',
        failure:
          'An unusually worded limitation-of-liability clause is labelled as a warranty, or a clause fits no taxonomy entry at all.',
        recovery:
          'Every classification carries the clause text it was based on. Unmatched clauses go to an unclassified bucket with the text shown, rather than being forced into the nearest category.',
      },
      {
        name: 'Deterministic validation',
        detail:
          'Code checks that defined terms are defined, cross-references resolve, dates are ordered, notice periods are numeric, schedules exist, and every clause maps to a playbook entry.',
        system: 'Deterministic validator and reference resolver',
        failure:
          'A cross-reference points to a section that was deleted in the latest version, or a defined term is used before it is defined.',
        recovery:
          'Dangling references are reported with both locations and validation fails closed. The document cannot reach approval until the reference is fixed or explicitly waived with a recorded reason.',
      },
      {
        name: 'Business rules',
        detail:
          'Deviation rules compare positions against the playbook: liability cap above the limit, termination for convenience accepted, governing law outside the approved list, or a missing data-protection schedule.',
        system: 'Rules engine pinned to a playbook version',
        failure:
          'The playbook is updated mid-review, so the same clause passes under one version and fails under another.',
        recovery:
          'Each review is pinned to the playbook version it started with. A version change re-runs the rule set and records which version produced each finding, so nothing silently flips.',
      },
      {
        name: 'Human approval',
        detail:
          'Counsel reads the deviation list with the underlying clause text, accepts, rejects, or edits each deviation, and signs off on the redline.',
        system: 'Review console and approval state machine',
        failure:
          'Counsel approves while a colleague edits the same document, so the approval refers to text that has already changed.',
        recovery:
          'Approval binds to a document version hash. A mismatch invalidates the approval and returns the review to the reviewer with the changed sections highlighted.',
      },
      {
        name: 'Final action / integration',
        detail:
          'The redline is exported, agreed positions and key dates are written to the contract system, obligation reminders are created, and an audit entry records the approver and the playbook version.',
        system: 'Contract lifecycle adapter, obligations calendar, and audit log',
        failure:
          'The contract system rejects the record because the counterparty is not registered as a legal entity.',
        recovery:
          'The rejection is attached to the approval and the redline is still exported. The record is queued for entity setup with no partial write left behind.',
      },
    ],
  },
  {
    slug: 'customer-onboarding',
    name: 'Customer onboarding',
    industry: 'Financial services & fintech',
    summary:
      'Identity documents, registries, and screening results are assembled into a reviewable case, with the compliance decision left to a reviewer.',
    input:
      'Applications from a portal or email with identity documents, proof of address, bank letters, company registrations, and ownership information.',
    output:
      'An approved or declined onboarding case with a stored evidence pack and an audit trail linking each document to the decision.',
    human:
      'A compliance reviewer resolves screening hits, confirms beneficial ownership, and makes the onboarding decision with a recorded rationale.',
    stages: [
      {
        name: 'Incoming data',
        detail:
          'Applications arrive with a document set that varies by applicant type. Each submission is registered as a case with its documents, arrival order, and channel.',
        system: 'Case intake and object store',
        failure:
          'The applicant submits twice, or sends a corrected document after the first submission.',
        recovery:
          'Cases are keyed to applicant and submission window. Later documents attach to the open case and supersede earlier ones with a recorded reason, so the reviewer sees one current set.',
      },
      {
        name: 'Initial processing',
        detail:
          'Each document is classified, checked for legibility, and compared with the requirement matrix for the applicant type. The case file is assembled in a fixed order.',
        system: 'Document classifier and completeness checker',
        failure:
          'A required document is present but unreadable, or the applicant type is ambiguous between sole trader and company.',
        recovery:
          'The case is held as incomplete with the missing or unreadable item named. The reviewer sets the applicant type before extraction runs, because the requirement matrix depends on it.',
      },
      {
        name: 'Extraction / classification',
        detail:
          'Legal name, registration number, registered address, directors and beneficial owners, and bank details are extracted into a schema, and entity structure is classified.',
        system: 'Schema-constrained extraction over an LLM',
        failure:
          'The name on the identity document differs from the bank letter by a middle name or a transliteration.',
        recovery:
          'Names are compared after normalization, and any residual difference becomes a review item with both variants shown. It is never resolved by picking one automatically.',
      },
      {
        name: 'Deterministic validation',
        detail:
          'Code validates document number formats and checksums, expiry against the submission date, address normalization, and registry lookups where a registry interface exists.',
        system: 'Format validators and registry adapter',
        failure:
          'The registry is unavailable during validation, or the registration number exists but the registered name differs.',
        recovery:
          'An unavailable registry records the check as not performed, never as passed. The case waits in a pending-evidence state until the check runs or a reviewer records a manual verification.',
      },
      {
        name: 'Business rules',
        detail:
          'Risk rules combine applicant type, jurisdiction, ownership structure, and screening results to select the review track. Screening returns hits; the rules classify them and do not clear them.',
        system: 'Rules engine and screening adapter',
        failure:
          'Screening returns a possible match on a common name, or the risk score falls between two track thresholds.',
        recovery:
          'Ambiguous matches go to a compliance reviewer with the matched fields shown. The workflow never downgrades a screening hit to clear on its own.',
      },
      {
        name: 'Human approval',
        detail:
          'A compliance reviewer resolves hits, confirms beneficial ownership, and approves or declines the case with a recorded rationale and the evidence they relied on.',
        system: 'Review console and decision record',
        failure:
          'The reviewer approves a case that has since been reopened by a late-arriving document.',
        recovery:
          'Approval binds to a case revision. A reopened case invalidates the pending approval and requires a fresh decision from the reviewer.',
      },
      {
        name: 'Final action / integration',
        detail:
          'The account is created in the core system, the evidence pack is stored with retention metadata, and an audit entry links each document to the decision.',
        system: 'Core system adapter, evidence store, and audit log',
        failure:
          'Account creation succeeds but evidence storage fails, leaving an active account with no retrievable pack.',
        recovery:
          'Account creation and evidence storage are treated as one unit: a failed evidence write blocks activation and raises an exception, so an account cannot go live without its pack.',
      },
    ],
  },
  {
    slug: 'claims-processing',
    name: 'Claims processing',
    industry: 'Health insurance',
    summary:
      'A read-only investigation assembles evidence and rules findings for a claims reviewer, who makes the decision the system is not allowed to make.',
    input:
      'Claim forms and supporting documents from members, providers, or a portal, together with the applicable policy and prior claim history.',
    output:
      'An evidence pack and investigation trace attached to the case, plus the reviewer’s decision recorded in the claims system.',
    human:
      'A claims reviewer weighs the evidence and decides in the claims system. The AI investigates and summarises; it never approves, denies, or pays.',
    stages: [
      {
        name: 'Incoming data',
        detail:
          'Claim forms and supporting documents arrive from the member, the provider, or a portal. Each claim is registered as a case with its document set and arrival order.',
        system: 'Claims intake and case store',
        failure:
          'The same claim arrives through two channels, or a provider re-sends a corrected invoice.',
        recovery:
          'Cases are deduplicated on member, service date, provider, and amount. The later submission is linked to the original case and marked as a superseding document, not processed as a second claim.',
      },
      {
        name: 'Initial processing',
        detail:
          'Documents are classified, scanned pages are OCRed, and the case file is assembled with a record of which pages were readable and which were not.',
        system: 'Document classifier and OCR service',
        failure:
          'A discharge summary scans at an angle and the diagnosis block cannot be read with confidence.',
        recovery:
          'The page is marked low-confidence, and the case cannot move to investigation until a reviewer confirms the page or asks for a re-scan.',
      },
      {
        name: 'Extraction / classification',
        detail:
          'Procedure and diagnosis codes, service dates, billed amounts, provider identity, and policy references are extracted. Investigation agents then gather the applicable policy terms and related prior claims as evidence.',
        system: 'Schema-constrained extraction and read-only investigation agents',
        failure:
          'An agent retrieves a policy clause from the wrong policy year, or a code on the form is ambiguous between two procedures.',
        recovery:
          'Every retrieved passage carries its source document and effective date. A clause outside the service-date policy year is rejected by validation, and the code ambiguity becomes a question for the reviewer.',
      },
      {
        name: 'Deterministic validation',
        detail:
          'Code validates code formats against the catalogue, checks that service dates fall inside the policy period, recomputes billed amounts as integer paise, and detects duplicate or overlapping claims.',
        system: 'Deterministic validator, code catalogue, and integer money type',
        failure:
          'The billed amount and the line-item sum disagree, or the procedure code is valid but not covered by the plan.',
        recovery:
          'A mismatch is reported with both figures and the case is held. Coverage is expressed as a rules finding for the reviewer, never as an automatic denial.',
      },
      {
        name: 'Business rules',
        detail:
          'Coverage rules produce a findings report: items within benefit limits, items excluded, items needing more evidence, and prior claims that are relevant. The report states findings, never an outcome.',
        system: 'Rules engine and benefit configuration',
        failure:
          'Two benefit rules conflict, or the configuration for that plan version is missing.',
        recovery:
          'A rule conflict fails closed into a reviewer note citing both rules. A missing configuration blocks the report instead of defaulting to covered.',
      },
      {
        name: 'Human approval',
        detail:
          'The reviewer reads the evidence summary, the rules findings, and the investigation trace, then makes the decision in the claims system. The agent’s tool inventory has no approve, deny, or pay authority.',
        system: 'Reviewer console and claims system of record',
        failure:
          'The reviewer decides before a late document is processed, or disagrees with a rules finding.',
        recovery:
          'A late document reopens the case and marks the decision as based on an incomplete file. Disagreement is recorded as a reviewer override with a required reason, attributed to that reviewer.',
      },
      {
        name: 'Final action / integration',
        detail:
          'The reviewer records the decision in the claims system. The workflow stores the evidence pack, the investigation trace, and an audit entry. No payment is initiated by the system.',
        system: 'Claims system adapter, evidence store, and audit log',
        failure:
          'The claims system rejects the decision write, or the audit entry cannot be written.',
        recovery:
          'A rejected write returns the case to the reviewer with the system error attached. A failed audit write blocks completion and raises an operational alert, because an unaudited decision must not stand.',
      },
    ],
  },
  {
    slug: 'vendor-onboarding',
    name: 'Vendor onboarding',
    industry: 'Procurement',
    summary:
      'Supplier documents are checked against requirements and bank details are verified before anything reaches the payment master.',
    input:
      'Supplier requests from business owners with tax registrations, bank letters, insurance certificates, and compliance questionnaires.',
    output:
      'An active supplier in the ERP and payment master, with the evidence pack and verification steps attached to the record.',
    human:
      'The business owner and, where required, finance or compliance approve the supplier; bank-detail verification is always a human step.',
    stages: [
      {
        name: 'Incoming data',
        detail:
          'Supplier requests arrive from business owners with a document pack. Each request is registered with the requesting owner, category, and expected spend band.',
        system: 'Supplier intake form and document store',
        failure:
          'A request is submitted for a supplier that already exists under a different legal name.',
        recovery:
          'Tax identifier and normalized legal name are matched against the supplier master. A possible duplicate holds the request for the owner to confirm a merge or a genuinely new record.',
      },
      {
        name: 'Initial processing',
        detail:
          'Documents are classified, checked against the requirement matrix for the supplier type and spend category, and assembled into a pack in a fixed order.',
        system: 'Document classifier and completeness checker',
        failure:
          'A tax registration has expired, or the insurance certificate covers a different legal entity than the supplier.',
        recovery:
          'Expired or mismatched documents are listed as blocking findings with the specific reason. The request cannot advance to approval while a blocking finding is open.',
      },
      {
        name: 'Extraction / classification',
        detail:
          'Legal name, tax identifier, registered address, bank details, insurance coverage, and data-processing role are extracted, and the supplier category and risk-tier inputs are classified.',
        system: 'Schema-constrained extraction over an LLM',
        failure:
          'Bank details are handwritten, or the legal name includes a trading name in brackets.',
        recovery:
          'Handwritten fields are marked low-confidence for a human to read. The legal name is extracted as printed and any trading name is kept as a separate alias, never merged silently.',
      },
      {
        name: 'Deterministic validation',
        detail:
          'Code validates tax-identifier checksums, IBAN structure and checksum, certificate expiry, address normalization, and whether the bank account name matches the legal entity.',
        system: 'Format validators and checksum library',
        failure:
          'The IBAN checksum passes but the account holder name differs from the supplier legal name.',
        recovery:
          'A name mismatch is a hard finding that requires a call-back verification recorded by a person. It is never cleared automatically on the strength of a passing checksum.',
      },
      {
        name: 'Business rules',
        detail:
          'Rules set the approval route by spend, category, jurisdiction, and whether bank details differ from an existing record. Any bank-detail change adds a verification step.',
        system: 'Rules engine over supplier master data',
        failure:
          'An existing supplier’s bank details are changed by email with no verification path recorded.',
        recovery:
          'The change is quarantined from the payment master until a separate verification is completed and attributed to a named person.',
      },
      {
        name: 'Human approval',
        detail:
          'The business owner and, where required, finance or compliance approve the supplier with the findings, evidence, and verification records visible.',
        system: 'Approval state machine with role checks',
        failure:
          'An approver signs off on a pack that was amended after they opened it.',
        recovery:
          'Approval binds to a pack version hash. Any amendment invalidates pending approvals and re-notifies each approver with the changed documents named.',
      },
      {
        name: 'Final action / integration',
        detail:
          'The supplier is created in the ERP and payment master, the evidence pack is attached, and an audit entry records the approvers and verification steps.',
        system: 'ERP adapter, payment master, and audit log',
        failure:
          'The ERP creates the supplier but the payment master write fails, leaving a supplier that cannot be paid.',
        recovery:
          'The supplier is created inactive and only activated once the payment master write succeeds, so no supplier exists in a half-onboarded state.',
      },
    ],
  },
  {
    slug: 'order-exception-handling',
    name: 'Order exception handling',
    industry: 'Retail & e-commerce operations',
    summary:
      'Fulfilment exceptions are classified, checked against real stock and payment state, and resolved through a bounded set of options.',
    input:
      'Orders from storefronts, marketplaces, and EDI feeds, plus fulfilment events such as shipments, cancellations, returns, and carrier exceptions.',
    output:
      'A resolved exception with the chosen action executed across order management, payment, and notification, and an audit entry naming the rule set and approver.',
    human:
      'An operations owner chooses a resolution whenever the rules allow more than one, or when value or account impact crosses a threshold.',
    stages: [
      {
        name: 'Incoming data',
        detail:
          'Orders and fulfilment events arrive from several channels. Events are keyed to the order and sequenced before anything downstream reacts to them.',
        system: 'Order intake and event stream',
        failure:
          'An order arrives twice from a marketplace retry, or an event arrives before its order record exists.',
        recovery:
          'Events are keyed to order, event type, and sequence, and buffered until the order exists. Duplicates collapse onto the same order version instead of creating a second order.',
      },
      {
        name: 'Initial processing',
        detail:
          'Order and line data are normalized across channels, currencies and units are reconciled, and anomalies such as zero-value lines or impossible delivery windows are flagged.',
        system: 'Normalizer and anomaly detector',
        failure:
          'A unit mismatch between cases and units makes a line look ten times larger than ordered.',
        recovery:
          'Quantities are converted only through an explicit unit mapping. An unmapped unit becomes a blocking exception rather than a guessed conversion.',
      },
      {
        name: 'Extraction / classification',
        detail:
          'The exception type is classified from order and fulfilment context: stock-out, address failure, payment mismatch, split-shipment conflict, or carrier exception.',
        system: 'Classification over order context with a rules taxonomy',
        failure:
          'A carrier exception is classified as an address failure because the tracking text is ambiguous.',
        recovery:
          'A classification must cite the event text it used. Ambiguous text leaves the exception unclassified and routes it to the operations queue with the raw event attached.',
      },
      {
        name: 'Deterministic validation',
        detail:
          'Code checks inventory availability, address validity against the carrier’s rules, captured payment against order total, and whether promised dates are feasible from the warehouse calendar.',
        system: 'Deterministic checks with inventory and payment adapters',
        failure:
          'The captured payment differs from the order total after a partial cancellation.',
        recovery:
          'The difference is computed and shown, and the order is held from fulfilment until the amount is corrected or the difference is approved by a person.',
      },
      {
        name: 'Business rules',
        detail:
          'Rules determine the allowed resolution set — substitute, split, hold, refund, or cancel — bounded by account tier, margin, and stock position. Rules produce options, not actions.',
        system: 'Resolution rules engine',
        failure:
          'No allowed resolution satisfies the constraints: no stock, no substitute, and a refund above the allowed threshold.',
        recovery:
          'The exception escalates to an operations owner with each blocked option and the constraint that blocked it listed explicitly, so the decision starts from facts.',
      },
      {
        name: 'Human approval',
        detail:
          'An operations owner selects a resolution when the rules allow more than one, or when the value or account impact crosses a threshold.',
        system: 'Operations console and approval record',
        failure:
          'The owner selects a substitute after inventory changed, so the chosen option is no longer available.',
        recovery:
          'The chosen resolution is re-validated at commit time. A failed re-check returns the exception with the new constraint instead of executing a stale plan.',
      },
      {
        name: 'Final action / integration',
        detail:
          'The resolution is executed: the order is adjusted, the refund or replacement is triggered, the buyer is notified, and an audit entry records the rule set and approval behind it.',
        system: 'Order management, payment, and notification adapters with an audit log',
        failure:
          'The refund succeeds but the order adjustment fails, so the order still shows as fulfilled.',
        recovery:
          'Each side effect is recorded before it is attempted and reconciled after. An unmatched pair raises an exception that blocks closure until both sides agree.',
      },
    ],
  },
];

export const WORKFLOW_STAGE_NAMES = [
  'Incoming data',
  'Initial processing',
  'Extraction / classification',
  'Deterministic validation',
  'Business rules',
  'Human approval',
  'Final action / integration',
];
