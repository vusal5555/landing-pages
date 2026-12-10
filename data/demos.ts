import type { DemoId } from "./portfolio";

type Json = string | number | boolean | null | Json[] | { [key: string]: Json };
type Sample = { label: string; input: string; result: string; output: { [key: string]: Json }; source?: { title: string; excerpt: string } };
type Demo = { title: string; action: string; stages: readonly string[]; explanation: string; samples: readonly Sample[] };

export const playgroundModes = [
  ["reservation", "Reservation extraction"],
  ["intent", "Intent classification"],
  ["faq", "FAQ chatbot"],
  ["rag", "RAG retrieval"],
  ["structured", "Structured output"],
] as const satisfies readonly (readonly [DemoId, string])[];

export const ragStages = [
  ["Documents", "Ingest the source material and retain document identifiers so retrieved passages remain traceable.", "file"],
  ["Chunking", "Split documents into passages small enough to retrieve independently, keeping relevant section boundaries where possible.", "layers"],
  ["Embeddings", "Encode each passage as a vector so the system can search by meaning rather than exact wording.", "activity"],
  ["Vector Database", "Store the vectors alongside passage references. FAISS is the vector index in this architecture.", "database"],
  ["Retrieval", "Embed the user’s query and look up nearby vectors to find relevant source passages.", "search"],
  ["LLM", "Send the question and retrieved context to the model through Ollama. The model should abstain when the passages don’t support an answer.", "spark"],
  ["Answer", "Return the grounded response and reference the passage used so a reader can check it.", "message"],
] as const;

export const demos: Record<DemoId, Demo> = {
  reservation: {
    title: "Reservation information extraction", action: "Run extraction",
    stages: ["Read guest email", "Extract stays", "Validate output"],
    explanation: "Each stay is represented independently. Unknown fields remain null and trigger review instead of being inferred or silently dropped.",
    samples: [
      { label: "Single room", input: "Subject: July stay\n\nHello, can we book one double room from 14 to 17 July 2027 for 2 adults and 1 child? Thanks!", result: "One stay extracted. The request is ready for availability review.", output: { stays: [{ arrival: "2027-07-14", departure: "2027-07-17", adults: 2, children: 1, room_type: "double" }], validation: { status: "valid", missing_fields: [] }, next_action: "check_availability" } },
      { label: "Multiple rooms and dates", input: "Subject: Two rooms for our trip\n\nWe need a twin for two adults, 2–5 August 2027. Separately, can you book a family room for two adults and two kids, 3–6 August 2027?", result: "Two stays with different dates and party sizes were extracted from one email.", output: { stays: [{ arrival: "2027-08-02", departure: "2027-08-05", adults: 2, children: 0, room_type: "twin" }, { arrival: "2027-08-03", departure: "2027-08-06", adults: 2, children: 2, room_type: "family" }], validation: { status: "valid", missing_fields: [] }, next_action: "check_availability" } },
      { label: "Missing departure date", input: "Subject: September reservation\n\nHi, do you have a double room for two adults, no children, arriving 22 September 2027? We’re not sure when we’ll check out yet.", result: "The departure date is missing. The workflow asks for clarification.", output: { stays: [{ arrival: "2027-09-22", departure: null, adults: 2, children: 0, room_type: "double" }], validation: { status: "incomplete", missing_fields: ["stays[0].departure"] }, next_action: "request_missing_details" } },
    ],
  },
  meeting: {
    title: "Meeting room enquiry processing", action: "Process event enquiry",
    stages: ["Read event enquiry", "Extract requirements", "Route for review"],
    explanation: "The example keeps attendee count, layout, and optional requirements separate so an events team can check and price the request.",
    samples: [
      { label: "Team workshop", input: "Could we hold a workshop for 24 on 12 May 2027 from 09:00 to 13:00? We need classroom seating, a projector, and a coffee break.", result: "Workshop requirements extracted and routed to the events desk.", output: { event_type: "workshop", date: "2027-05-12", start_local: "09:00", end_local: "13:00", attendees: 24, layout: "classroom", equipment: ["projector"], catering: ["coffee break"], route: "events_desk" } },
      { label: "Evening reception", input: "We’re looking for an evening reception space for 60 people on 9 June 2027. Standing reception with a microphone; we haven’t chosen a time yet.", result: "Reception requirements extracted. The start time is flagged for follow-up.", output: { event_type: "reception", date: "2027-06-09", attendees: 60, layout: "standing", equipment: ["microphone"], start_local: null, missing_fields: ["start_local"], route: "events_desk" } },
    ],
  },
  intent: {
    title: "Email intent classification", action: "Classify email",
    stages: ["Read email", "Identify intent", "Select destination"],
    explanation: "The intent label and routing destination are separate. A classifier can be evaluated independently of the rules that decide which handler receives the message.",
    samples: [
      { label: "Room booking", input: "Hi, do you have a double room for two adults from 4 to 7 October 2027?", result: "Room booking → Reservation extraction agent", output: { intent: "room_reservation", route: "reservation_extraction", signal: "Room availability request for specified dates" } },
      { label: "Event enquiry", input: "Can we reserve a space for a 40-person seminar with a projector on 25 October 2027?", result: "Meeting enquiry → Event extraction agent", output: { intent: "meeting_enquiry", route: "meeting_extraction", signal: "Group event with venue and equipment requirements" } },
      { label: "Guest FAQ", input: "What time is check-in, and can you store luggage before then?", result: "Hotel policy question → FAQ agent", output: { intent: "hotel_policy_question", route: "faq_agent", signal: "Question about check-in and luggage storage, no booking request" } },
    ],
  },
  faq: {
    title: "FAQ chatbot", action: "Ask FAQ agent",
    stages: ["Read question", "Look up policy", "Prepare response"],
    explanation: "Answers in this chat use fictional hotel policies. When the sample reference material cannot support an answer, the assistant hands off to staff.",
    samples: [
      { label: "Check-in and luggage", input: "When can I check in? Can I drop off my bags earlier?", result: "Check-in starts at 15:00. The front desk can hold luggage before check-in.", output: { topic: "arrival", policy: "synthetic-arrival-guide", escalated: false, answer: "Check-in starts at 15:00. The front desk can hold luggage before check-in." } },
      { label: "Breakfast hours", input: "What time is breakfast served?", result: "Breakfast is served from 07:00 to 10:30 in the ground-floor dining room.", output: { topic: "breakfast", policy: "synthetic-dining-guide", escalated: false, answer: "Breakfast is served from 07:00 to 10:30 in the ground-floor dining room." } },
      { label: "Unlisted policy", input: "Can your airport transfer fit a bicycle case?", result: "I don’t have a confirmed answer about bicycle cases. Please check with the front desk before booking a transfer.", output: { topic: "airport_transfer", policy: null, escalated: true, reason: "No applicable policy in the sample knowledge base" } },
    ],
  },
  rag: {
    title: "RAG document retrieval", action: "Retrieve and answer",
    stages: ["Read query", "Retrieve source passage", "Ground the answer"],
    explanation: "This simulation pairs each prompt with an excerpt from a fictional internal document. No live search runs, and the sample policies do not state legal or certification requirements.",
    samples: [
      { label: "Retention review", input: "In this sample policy, when should the team review its retention register?", result: "The sample policy says to review the retention register quarterly and when a new data category is added.", source: { title: "Sample GDPR operations handbook · §4.2", excerpt: "Review the retention register quarterly and whenever the team introduces a new category of data." }, output: { document_id: "synthetic-gdpr-operations", chunk_id: "4.2", answer: "Review quarterly and when adding a new data category.", grounded_in: ["4.2"] } },
      { label: "Control evidence", input: "Where should the audit team record access-review evidence in the sample playbook?", result: "The sample playbook directs teams to store access-review evidence in the control evidence register.", source: { title: "Sample ISO audit playbook · §2.3", excerpt: "Store completed access review records in the control evidence register with the reviewer and review date." }, output: { document_id: "synthetic-iso-playbook", chunk_id: "2.3", answer: "Store it in the control evidence register with the reviewer and review date.", grounded_in: ["2.3"] } },
    ],
  },
  structured: {
    title: "Structured output generation", action: "Validate and structure",
    stages: ["Read request", "Map to schema", "Validate required fields"],
    explanation: "A strict schema makes a downstream action predictable. The business-facing status blocks automatically creating records with missing required information.",
    samples: [
      { label: "Complete follow-up request", input: "Please create a high-priority follow-up for the sales team, due 20 July 2027, to confirm the event deposit.", result: "The request conforms to the task schema and is ready to create.", output: { kind: "follow_up", team: "sales", priority: "high", due_date: "2027-07-20", task: "Confirm the event deposit", validation: { status: "valid", missing_fields: [] } } },
      { label: "Missing deadline", input: "Please create a normal-priority follow-up for the events team to confirm catering. We haven’t set a deadline.", result: "The record is incomplete. Validation flags the missing due date.", output: { kind: "follow_up", team: "events", priority: "normal", due_date: null, task: "Confirm catering", validation: { status: "incomplete", missing_fields: ["due_date"] } } },
    ],
  },
};

export const syntheticReservations = [
  { id: "DEMO-104", guest: "Sample Guest A", arrival: "2027-07-14", departure: "2027-07-17", room: "Double", guests: "2 adults · 1 child", status: "Needs review" },
  { id: "DEMO-103", guest: "Sample Guest B", arrival: "2027-08-02", departure: "2027-08-05", room: "Twin", guests: "2 adults", status: "Approved" },
  { id: "DEMO-102", guest: "Sample Guest C", arrival: "2027-08-03", departure: "2027-08-06", room: "Family", guests: "2 adults · 2 children", status: "Needs review" },
  { id: "DEMO-101", guest: "Sample Guest D", arrival: "2027-09-22", departure: null, room: "Double", guests: "2 adults", status: "Incomplete" },
] as const;
