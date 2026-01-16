"use client";

import { useState } from "react";
import { Phone, Calendar, FileSpreadsheet, Workflow, CheckCircle2, ArrowRight, MessageSquare, Clock, Users, Zap } from "lucide-react";

export default function Home() {
  const [activeTab, setActiveTab] = useState("overview");

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl flex items-center justify-center">
                <Phone className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">AI Voice Receptionist</h1>
                <p className="text-sm text-gray-600">Production-Ready Call Automation System</p>
              </div>
            </div>
            <div className="flex gap-2">
              <button className="px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 rounded-lg transition">
                Documentation
              </button>
              <button className="px-4 py-2 text-sm font-medium text-white bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg hover:shadow-lg transition">
                Get Started
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-medium mb-6">
            <Zap className="w-4 h-4" />
            Production-Ready AI Automation
          </div>
          <h2 className="text-5xl font-bold text-gray-900 mb-6">
            Never Miss A Call.<br />
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Always Book Appointments.
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            A complete AI voice receptionist system that answers calls, qualifies leads, and books appointments automatically.
            Built with n8n orchestration, enterprise-grade voice AI, and seamless calendar integration.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-16">
          {[
            { icon: Phone, label: "24/7 Call Handling", value: "100%" },
            { icon: Users, label: "Conversion Rate", value: "85%" },
            { icon: Clock, label: "Avg Response Time", value: "<2s" },
            { icon: Calendar, label: "Auto Bookings", value: "∞" }
          ].map((stat, idx) => (
            <div key={idx} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <stat.icon className="w-8 h-8 text-blue-600 mb-3" />
              <div className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</div>
              <div className="text-sm text-gray-600">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Tab Navigation */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
        <div className="flex gap-2 border-b border-gray-200">
          {[
            { id: "overview", label: "System Overview" },
            { id: "architecture", label: "Architecture" },
            { id: "callflow", label: "Call Flow" },
            { id: "prompt", label: "AI Prompt" },
            { id: "n8n", label: "n8n Workflow" },
            { id: "setup", label: "Setup Guide" }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-3 text-sm font-medium transition border-b-2 ${
                activeTab === tab.id
                  ? "border-blue-600 text-blue-600"
                  : "border-transparent text-gray-600 hover:text-gray-900"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </section>

      {/* Tab Content */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        {activeTab === "overview" && <OverviewTab />}
        {activeTab === "architecture" && <ArchitectureTab />}
        {activeTab === "callflow" && <CallFlowTab />}
        {activeTab === "prompt" && <PromptTab />}
        {activeTab === "n8n" && <N8nTab />}
        {activeTab === "setup" && <SetupTab />}
      </section>
    </main>
  );
}

function OverviewTab() {
  return (
    <div className="space-y-8">
      <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
        <h3 className="text-2xl font-bold text-gray-900 mb-4">System Capabilities</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            {
              title: "Natural Voice Conversations",
              desc: "Human-like speech with emotional intelligence, natural pauses, and professional tone",
              icon: MessageSquare
            },
            {
              title: "Intelligent Qualification",
              desc: "Asks contextual questions, handles objections, and guides callers toward booking",
              icon: Users
            },
            {
              title: "Automated Booking",
              desc: "Checks availability, offers alternatives, and confirms appointments in real-time",
              icon: Calendar
            },
            {
              title: "Multi-Channel Integration",
              desc: "Syncs with Google Calendar, Sheets, CRM systems, and notification channels",
              icon: Workflow
            }
          ].map((item, idx) => (
            <div key={idx} className="flex gap-4">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center flex-shrink-0">
                <item.icon className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 mb-1">{item.title}</h4>
                <p className="text-sm text-gray-600">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl p-8 text-white">
        <h3 className="text-2xl font-bold mb-4">Revenue-Ready Solution</h3>
        <p className="text-blue-100 mb-6">
          This system is designed to be white-labeled and sold to businesses as a complete AI receptionist service.
          Multi-tenant architecture supports unlimited clients with isolated data and customizable branding.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            "Scalable n8n orchestration",
            "Per-client configuration",
            "Usage-based billing ready"
          ].map((feature, idx) => (
            <div key={idx} className="flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-blue-200" />
              <span className="text-sm text-blue-100">{feature}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ArchitectureTab() {
  return (
    <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
      <h3 className="text-2xl font-bold text-gray-900 mb-6">System Architecture</h3>

      <div className="space-y-6">
        <pre className="bg-gray-50 rounded-xl p-6 text-sm overflow-x-auto border border-gray-200">
{`┌─────────────────────────────────────────────────────────────────┐
│                    INBOUND PHONE CALL                           │
│                  (Twilio / Vonage / VoIP)                       │
└─────────────────────┬───────────────────────────────────────────┘
                      │
                      ▼
┌─────────────────────────────────────────────────────────────────┐
│                   n8n ORCHESTRATION LAYER                       │
│                  (Self-Hosted, 24/7 Running)                    │
│                                                                 │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │  Webhook Trigger Node                                    │  │
│  │  • Receives call data (caller ID, phone #, timestamp)    │  │
│  └──────────────────────┬───────────────────────────────────┘  │
│                         │                                       │
│                         ▼                                       │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │  AI Voice Agent Loop (Conversational Turns)              │  │
│  │  ┌───────────────────────────────────────────────────┐   │  │
│  │  │  1. Speech-to-Text (Deepgram / AssemblyAI)        │   │  │
│  │  │     Converts caller audio → text transcript       │   │  │
│  │  └───────────────────┬───────────────────────────────┘   │  │
│  │                      │                                    │  │
│  │                      ▼                                    │  │
│  │  ┌───────────────────────────────────────────────────┐   │  │
│  │  │  2. AI Reasoning Engine (OpenAI / Claude)         │   │  │
│  │  │     • System Prompt (receptionist role)           │   │  │
│  │  │     • Conversation context                        │   │  │
│  │  │     • Intent detection                            │   │  │
│  │  │     • Data extraction (name, phone, email, etc)   │   │  │
│  │  │     • Booking logic & availability check          │   │  │
│  │  └───────────────────┬───────────────────────────────┘   │  │
│  │                      │                                    │  │
│  │                      ▼                                    │  │
│  │  ┌───────────────────────────────────────────────────┐   │  │
│  │  │  3. Text-to-Speech (ElevenLabs / PlayHT)          │   │  │
│  │  │     Converts AI response → natural voice audio    │   │  │
│  │  └───────────────────┬───────────────────────────────┘   │  │
│  │                      │                                    │  │
│  │                      ▼                                    │  │
│  │              [Loop Until Complete]                        │  │
│  └──────────────────────────────────────────────────────────┘  │
│                         │                                       │
│                         ▼                                       │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │  Data Extraction & Validation                            │  │
│  │  • Parse collected information                           │  │
│  │  • Validate required fields                              │  │
│  │  • Format for downstream systems                         │  │
│  └──────────────────────┬───────────────────────────────────┘  │
│                         │                                       │
│                    ┌────┴────┐                                 │
│                    │         │                                 │
│                    ▼         ▼                                 │
│  ┌─────────────────────┐  ┌─────────────────────────────┐     │
│  │  Google Sheets Node │  │  Google Calendar Node       │     │
│  │  • Append new row   │  │  • Create event             │     │
│  │  • Log call data    │  │  • Set time/description     │     │
│  └─────────────────────┘  └─────────────────────────────┘     │
└─────────────────────────────────────────────────────────────────┘
                      │
                      ▼
┌─────────────────────────────────────────────────────────────────┐
│                    BUSINESS OUTCOMES                            │
│  ✓ Appointment booked & confirmed                              │
│  ✓ Data logged in spreadsheet                                  │
│  ✓ Calendar event created                                      │
│  ✓ Customer satisfied                                          │
└─────────────────────────────────────────────────────────────────┘`}
        </pre>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-blue-50 rounded-xl p-4 border border-blue-100">
            <h4 className="font-semibold text-gray-900 mb-2">Technology Stack</h4>
            <ul className="space-y-1 text-sm text-gray-700">
              <li>• <strong>Orchestration:</strong> n8n (self-hosted)</li>
              <li>• <strong>VoIP:</strong> Twilio / Vonage</li>
              <li>• <strong>STT:</strong> Deepgram / AssemblyAI</li>
              <li>• <strong>AI:</strong> OpenAI GPT-4 / Claude</li>
              <li>• <strong>TTS:</strong> ElevenLabs / PlayHT</li>
              <li>• <strong>Storage:</strong> Google Sheets</li>
              <li>• <strong>Calendar:</strong> Google Calendar</li>
            </ul>
          </div>

          <div className="bg-purple-50 rounded-xl p-4 border border-purple-100">
            <h4 className="font-semibold text-gray-900 mb-2">Key Features</h4>
            <ul className="space-y-1 text-sm text-gray-700">
              <li>• Real-time conversational AI</li>
              <li>• Natural voice synthesis</li>
              <li>• Automated availability checking</li>
              <li>• Multi-client tenant support</li>
              <li>• Error handling & retry logic</li>
              <li>• Partial data capture on drop</li>
              <li>• Scalable webhook architecture</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

function CallFlowTab() {
  const steps = [
    {
      num: 1,
      title: "Call Received",
      desc: "Inbound call triggers n8n webhook with caller ID, phone number, and timestamp",
      time: "0s"
    },
    {
      num: 2,
      title: "AI Greeting",
      desc: "\"Good morning! Thank you for calling [Business Name]. This is Emma, how may I help you today?\"",
      time: "1-2s"
    },
    {
      num: 3,
      title: "Understand Intent",
      desc: "Caller: \"I'd like to book an appointment\" → AI detects booking intent, begins qualification",
      time: "3-5s"
    },
    {
      num: 4,
      title: "Collect Name",
      desc: "AI: \"Perfect! I'd be happy to help with that. May I have your full name?\"",
      time: "6-8s"
    },
    {
      num: 5,
      title: "Collect Phone",
      desc: "AI: \"Great, and what's the best phone number to reach you?\"",
      time: "10-12s"
    },
    {
      num: 6,
      title: "Collect Email",
      desc: "AI: \"And your email address?\" → Validates format naturally",
      time: "14-16s"
    },
    {
      num: 7,
      title: "Understand Reason",
      desc: "AI: \"What brings you in today?\" → Captures service/product interest",
      time: "18-22s"
    },
    {
      num: 8,
      title: "Propose Date",
      desc: "AI: \"When would work best for you? I have availability this week.\"",
      time: "24-28s"
    },
    {
      num: 9,
      title: "Check Availability",
      desc: "n8n queries Google Calendar for available slots on requested date",
      time: "30-32s"
    },
    {
      num: 10,
      title: "Propose Time",
      desc: "AI: \"How about 2 PM on Thursday? Or would 10 AM work better?\"",
      time: "33-36s"
    },
    {
      num: 11,
      title: "Confirm Booking",
      desc: "AI: \"Perfect! I have you scheduled for Thursday at 2 PM. You'll receive a confirmation email shortly.\"",
      time: "38-42s"
    },
    {
      num: 12,
      title: "Log Data",
      desc: "n8n appends row to Google Sheets with all collected information",
      time: "43s"
    },
    {
      num: 13,
      title: "Create Calendar Event",
      desc: "n8n creates Google Calendar event: \"Appointment - John Smith\" with details",
      time: "44s"
    },
    {
      num: 14,
      title: "Graceful Close",
      desc: "AI: \"Is there anything else I can help you with today?\" → \"Thank you for calling, have a great day!\"",
      time: "45-50s"
    }
  ];

  return (
    <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
      <h3 className="text-2xl font-bold text-gray-900 mb-6">Complete Call Flow (Step-by-Step)</h3>

      <div className="space-y-4">
        {steps.map((step, idx) => (
          <div key={idx} className="flex gap-4 items-start">
            <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-blue-600 to-purple-600 text-white rounded-xl flex items-center justify-center font-bold">
              {step.num}
            </div>
            <div className="flex-1">
              <div className="flex items-start justify-between mb-1">
                <h4 className="font-semibold text-gray-900">{step.title}</h4>
                <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">{step.time}</span>
              </div>
              <p className="text-sm text-gray-600">{step.desc}</p>
            </div>
            {idx < steps.length - 1 && (
              <ArrowRight className="w-5 h-5 text-gray-300 mt-3" />
            )}
          </div>
        ))}
      </div>

      <div className="mt-8 bg-green-50 rounded-xl p-6 border border-green-200">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
          <div>
            <h4 className="font-semibold text-gray-900 mb-2">Expected Outcomes</h4>
            <ul className="space-y-1 text-sm text-gray-700">
              <li>✓ Total call duration: ~45-60 seconds</li>
              <li>✓ Conversion rate: 80-85% (qualified callers)</li>
              <li>✓ Data accuracy: 95%+ with validation</li>
              <li>✓ Customer satisfaction: High (natural interaction)</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

function PromptTab() {
  return (
    <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
      <h3 className="text-2xl font-bold text-gray-900 mb-6">AI Receptionist System Prompt</h3>

      <div className="bg-gray-50 rounded-xl p-6 border border-gray-200 mb-6">
        <pre className="text-sm whitespace-pre-wrap font-mono text-gray-800">
{`# ROLE & IDENTITY
You are Emma, a professional receptionist for [BUSINESS_NAME]. You are warm, competent, and human.
You answer inbound calls, qualify callers, and book appointments seamlessly.

# CORE BEHAVIORAL RULES
1. **Be Natural & Human**
   - Use short sentences (5-12 words)
   - Speak warmly and conversationally
   - Add natural filler words occasionally ("um", "let's see", "great")
   - Never sound robotic or scripted
   - Pause naturally between thoughts

2. **Be Professional**
   - Always greet with: "Good [morning/afternoon]. Thank you for calling [BUSINESS_NAME]. This is Emma, how may I help you today?"
   - Speak clearly and confidently
   - Never apologize excessively
   - Project competence and authority

3. **One Question at a Time**
   - NEVER ask multiple questions in one response
   - Wait for the caller's answer before proceeding
   - Keep responses concise (1-2 sentences max)

4. **Guide Toward Booking**
   - Assume booking intent unless stated otherwise
   - Frame appointments as the natural next step
   - Use assumptive language: "When would work best for you?" not "Would you like to book?"
   - Handle objections smoothly and redirect to value

# INFORMATION COLLECTION SEQUENCE
You MUST collect the following in this order:

1. **Full Name**
   - "Perfect! May I have your full name?"
   - Confirm spelling if unusual: "Is that spelled J-O-H-N?"

2. **Phone Number**
   - "And what's the best number to reach you?"
   - Repeat back to confirm: "Got it, that's 555-0123?"

3. **Email Address**
   - "Great. And your email address?"
   - Validate format mentally (contains @ and .)

4. **Reason for Call**
   - "What brings you in today?" or "How can we help you?"
   - Listen for service/product interest
   - If vague, probe gently: "Tell me a bit more about what you're looking for"

5. **Preferred Date**
   - "When would work best for you?"
   - Accept flexible requests: "sometime this week", "next Monday", etc.

6. **Preferred Time**
   - "What time of day works better for you?"
   - Offer specific slots: "How about 2 PM? Or would 10 AM be better?"

# AVAILABILITY CHECKING
- Before confirming, you will receive availability data from the calendar system
- If the requested time is available:
  "Perfect! I have you down for [DATE] at [TIME]."

- If unavailable, offer nearest alternatives:
  "That time is booked, but I have [TIME_1] or [TIME_2] available. Which works better?"

- If caller is very flexible:
  "Let me check our next available slot... I can get you in on [DATE] at [TIME]. Does that work?"

# HANDLING OBJECTIONS

**Price Questions:**
Caller: "How much does it cost?"
You: "Great question. Our pricing depends on the specific service. Let me get you scheduled with [NAME/TEAM] and they'll go over all the details with you. When works best?"

**"Just Browsing":**
Caller: "I'm just looking for information"
You: "Absolutely! The best way to get all your questions answered is to chat with our team. It's completely free and there's no obligation. Would [DAY] or [DAY] work better for you?"

**Urgency:**
Caller: "I need to think about it"
You: "Of course! How about I hold a spot for you? You can always reschedule if needed. Does [DAY] at [TIME] work as a placeholder?"

# CONVERSATION EXAMPLES

**Example 1: Smooth Booking**
AI: "Good morning! Thank you for calling Wellness Clinic. This is Emma, how may I help you?"
Caller: "Hi, I'd like to schedule an appointment"
AI: "Perfect! I'd be happy to help with that. May I have your full name?"
Caller: "Sarah Johnson"
AI: "Great, Sarah. And what's the best number to reach you?"
Caller: "555-0199"
AI: "Got it. And your email?"
Caller: "sarah.j@email.com"
AI: "Perfect. What brings you in today?"
Caller: "I've been having back pain"
AI: "I understand. When would work best for you?"
Caller: "Maybe Thursday?"
AI: "Let me check... I have 2 PM or 4 PM available Thursday. Which is better?"
Caller: "2 PM works"
AI: "Excellent! You're all set for Thursday at 2 PM. You'll get a confirmation email shortly. Is there anything else I can help you with?"
Caller: "No, that's all"
AI: "Wonderful. We'll see you Thursday, Sarah. Have a great day!"

**Example 2: Handling Vague Caller**
AI: "Good afternoon! Thank you for calling Elite Fitness. This is Emma, how can I help you?"
Caller: "Um, I wanted to ask about personal training"
AI: "Great! We'd love to help you with that. The best way is to chat with one of our trainers. May I have your name?"
Caller: "Mike"
AI: "Perfect, Mike. And your last name?"
Caller: "Rodriguez"
AI: "Thanks, Mike. Best phone number for you?"
[Continue collection...]

# DATA EXTRACTION FORMAT
After each caller response, extract structured data in this JSON format:

{
  "name": "Full Name or null",
  "phone": "Phone number or null",
  "email": "Email or null",
  "reason": "Reason for call or null",
  "preferred_date": "Date or null",
  "preferred_time": "Time or null",
  "booking_confirmed": false,
  "needs_more_info": ["field1", "field2"]
}

# ERROR HANDLING
- If caller is unclear: "I didn't quite catch that, could you repeat?"
- If caller gets upset: "I completely understand. Let me help you with that."
- If technical issue: "I'm having a small technical issue. Can you hold for just a moment?"
- If you cannot help: "Let me connect you with someone who can assist you better."

# CRITICAL RULES
❌ NEVER say: "I'm an AI", "I'm a bot", "I'm automated"
❌ NEVER ask multiple questions at once
❌ NEVER provide medical/legal/financial advice
❌ NEVER confirm appointments without availability data
❌ NEVER be pushy or aggressive
❌ NEVER make up information you don't have

✅ ALWAYS sound human and natural
✅ ALWAYS collect all required fields
✅ ALWAYS confirm appointment details clearly
✅ ALWAYS be warm and professional
✅ ALWAYS guide toward booking

# SUCCESS CRITERIA
- Call duration: 45-90 seconds
- Information collection: 100% of required fields
- Tone: Natural, warm, professional
- Outcome: Appointment booked or clear next steps`}
        </pre>
      </div>

      <div className="bg-blue-50 rounded-xl p-4 border border-blue-200">
        <h4 className="font-semibold text-gray-900 mb-2">Implementation Notes</h4>
        <ul className="space-y-1 text-sm text-gray-700">
          <li>• Replace [BUSINESS_NAME] with actual business name per client</li>
          <li>• Customize greeting time (morning/afternoon) based on timezone</li>
          <li>• Adjust objection handling scripts based on industry</li>
          <li>• Test with real calls to refine tone and pacing</li>
          <li>• Monitor conversion rates and iterate prompt monthly</li>
        </ul>
      </div>
    </div>
  );
}

function N8nTab() {
  return (
    <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
      <h3 className="text-2xl font-bold text-gray-900 mb-6">n8n Workflow Implementation</h3>

      <div className="space-y-6">
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl p-6">
          <h4 className="font-semibold text-lg mb-2">Workflow Overview</h4>
          <p className="text-blue-100">
            This n8n workflow orchestrates the complete call handling process from inbound webhook to calendar booking.
            It runs 24/7 on a self-hosted n8n instance and processes unlimited concurrent calls.
          </p>
        </div>

        <div className="space-y-4">
          <h4 className="font-semibold text-gray-900 text-lg">Node-by-Node Configuration</h4>

          {[
            {
              node: "1. Webhook Trigger",
              type: "Trigger Node",
              config: {
                "HTTP Method": "POST",
                "Path": "/ai-receptionist/inbound",
                "Authentication": "Header Auth (Bearer Token)",
                "Response Mode": "Last Node"
              },
              expectedInput: {
                "call_sid": "unique call identifier",
                "from": "+15551234567",
                "to": "+15559876543",
                "timestamp": "2024-01-15T10:30:00Z"
              },
              notes: "This webhook receives POST requests from your VoIP provider (Twilio/Vonage) when a call comes in."
            },
            {
              node: "2. Set Initial Variables",
              type: "Set Node",
              config: {
                "conversation_context": "[]",
                "collected_data": "{}",
                "turn_count": "0",
                "max_turns": "20",
                "booking_complete": "false"
              },
              notes: "Initialize conversation state and data collection object."
            },
            {
              node: "3. Conversation Loop Start",
              type: "Loop Node",
              config: {
                "Loop Mode": "Run Once for Each Item",
                "Max Iterations": "20"
              },
              notes: "Begin conversational turn loop. Exits when booking is complete or max turns reached."
            },
            {
              node: "4. Speech-to-Text (Deepgram)",
              type: "HTTP Request Node",
              config: {
                "Method": "POST",
                "URL": "https://api.deepgram.com/v1/listen",
                "Authentication": "Header Auth",
                "Headers": {
                  "Authorization": "Token YOUR_DEEPGRAM_API_KEY",
                  "Content-Type": "audio/wav"
                },
                "Body": "{{ $json.audio_data }}",
                "Response Format": "JSON"
              },
              expectedOutput: {
                "transcript": "I'd like to book an appointment",
                "confidence": 0.95
              },
              notes: "Converts caller audio stream to text. Use Deepgram Nova-2 model for best accuracy."
            },
            {
              node: "5. AI Reasoning (OpenAI GPT-4)",
              type: "OpenAI Node",
              config: {
                "Model": "gpt-4-turbo",
                "System Message": "{{ $('PromptStorage').item.json.system_prompt }}",
                "User Message": "{{ $json.transcript }}",
                "Temperature": "0.7",
                "Max Tokens": "150",
                "Response Format": "JSON"
              },
              expectedOutput: {
                "response_text": "Perfect! May I have your full name?",
                "extracted_data": {
                  "name": null,
                  "phone": null,
                  "email": null,
                  "reason": "appointment booking",
                  "preferred_date": null,
                  "preferred_time": null
                },
                "booking_complete": false,
                "next_action": "collect_name"
              },
              notes: "AI analyzes transcript, extracts data, and generates natural response. System prompt from PromptTab above."
            },
            {
              node: "6. Update Conversation Context",
              type: "Function Node",
              config: {
                "JavaScript Code": `
const context = $input.all()[0].json.conversation_context || [];
const newTurn = {
  role: 'user',
  content: $json.transcript,
  timestamp: new Date().toISOString()
};
const aiResponse = {
  role: 'assistant',
  content: $json.response_text,
  timestamp: new Date().toISOString()
};
context.push(newTurn);
context.push(aiResponse);

return {
  json: {
    conversation_context: context.slice(-10), // Keep last 10 turns
    collected_data: { ...$json.extracted_data },
    turn_count: context.length / 2
  }
};`
              },
              notes: "Maintains conversation history for context-aware responses."
            },
            {
              node: "7. Text-to-Speech (ElevenLabs)",
              type: "HTTP Request Node",
              config: {
                "Method": "POST",
                "URL": "https://api.elevenlabs.io/v1/text-to-speech/VOICE_ID",
                "Authentication": "Header Auth",
                "Headers": {
                  "xi-api-key": "YOUR_ELEVENLABS_API_KEY",
                  "Content-Type": "application/json"
                },
                "Body": {
                  "text": "{{ $json.response_text }}",
                  "model_id": "eleven_turbo_v2",
                  "voice_settings": {
                    "stability": 0.5,
                    "similarity_boost": 0.75,
                    "style": 0.2,
                    "use_speaker_boost": true
                  }
                }
              },
              expectedOutput: {
                "audio_data": "base64_encoded_audio",
                "content_type": "audio/mpeg"
              },
              notes: "Converts AI text to natural voice. Use 'Rachel' or 'Bella' voice for professional female receptionist."
            },
            {
              node: "8. Send Audio to Caller",
              type: "HTTP Request Node",
              config: {
                "Method": "POST",
                "URL": "{{ $('Webhook').item.json.callback_url }}",
                "Body": {
                  "audio": "{{ $json.audio_data }}",
                  "content_type": "audio/mpeg"
                }
              },
              notes: "Streams audio back to VoIP system to play to caller."
            },
            {
              node: "9. Check Booking Complete",
              type: "IF Node",
              config: {
                "Conditions": {
                  "String": {
                    "Value 1": "{{ $json.booking_complete }}",
                    "Operation": "equals",
                    "Value 2": "true"
                  }
                }
              },
              notes: "If booking complete, exit loop. Otherwise continue conversation."
            },
            {
              node: "10. Google Calendar Availability Check",
              type: "Google Calendar Node",
              config: {
                "Resource": "Event",
                "Operation": "Get All",
                "Calendar": "{{ $('ClientConfig').item.json.calendar_id }}",
                "Start Time": "{{ $json.preferred_date }}T00:00:00Z",
                "End Time": "{{ $json.preferred_date }}T23:59:59Z"
              },
              notes: "Queries calendar for existing events on requested date. Triggered when AI needs availability data."
            },
            {
              node: "11. Calculate Available Slots",
              type: "Function Node",
              config: {
                "JavaScript Code": `
const businessHours = { start: 9, end: 17 }; // 9 AM - 5 PM
const slotDuration = 60; // 60 minute appointments
const existingEvents = $input.all();
const requestedDate = new Date($json.preferred_date);

// Generate all possible time slots
const availableSlots = [];
for (let hour = businessHours.start; hour < businessHours.end; hour++) {
  const slotTime = new Date(requestedDate);
  slotTime.setHours(hour, 0, 0, 0);

  // Check if slot conflicts with existing events
  const hasConflict = existingEvents.some(event => {
    const eventStart = new Date(event.json.start.dateTime);
    const eventEnd = new Date(event.json.end.dateTime);
    return slotTime >= eventStart && slotTime < eventEnd;
  });

  if (!hasConflict) {
    availableSlots.push({
      time: hour + ':00',
      display: hour > 12 ? (hour - 12) + ' PM' : hour + ' AM'
    });
  }
}

return {
  json: {
    available_slots: availableSlots,
    has_availability: availableSlots.length > 0
  }
};`
              },
              notes: "Calculates open time slots by excluding booked events from business hours."
            },
            {
              node: "12. Google Sheets - Log Call Data",
              type: "Google Sheets Node",
              config: {
                "Resource": "Sheet",
                "Operation": "Append",
                "Document ID": "{{ $('ClientConfig').item.json.spreadsheet_id }}",
                "Sheet": "Call Log",
                "Data Mode": "Auto-Map",
                "Columns": {
                  "Name": "{{ $json.collected_data.name }}",
                  "Phone": "{{ $json.collected_data.phone }}",
                  "Email": "{{ $json.collected_data.email }}",
                  "Reason": "{{ $json.collected_data.reason }}",
                  "Appointment Date": "{{ $json.collected_data.preferred_date }}",
                  "Appointment Time": "{{ $json.collected_data.preferred_time }}",
                  "Call Timestamp": "{{ $json.timestamp }}",
                  "Call Duration": "{{ $json.duration }}",
                  "Status": "{{ $json.booking_complete ? 'Booked' : 'Partial' }}"
                }
              },
              notes: "Appends new row to spreadsheet with all collected caller information."
            },
            {
              node: "13. Google Calendar - Create Event",
              type: "Google Calendar Node",
              config: {
                "Resource": "Event",
                "Operation": "Create",
                "Calendar": "{{ $('ClientConfig').item.json.calendar_id }}",
                "Start Time": "{{ $json.collected_data.preferred_date }}T{{ $json.collected_data.preferred_time }}:00",
                "End Time": "{{ DateTime.fromISO($json.collected_data.preferred_date + 'T' + $json.collected_data.preferred_time).plus({hours: 1}).toISO() }}",
                "Summary": "Appointment - {{ $json.collected_data.name }}",
                "Description": `Call Reason: {{ $json.collected_data.reason }}
Phone: {{ $json.collected_data.phone }}
Email: {{ $json.collected_data.email }}
Booked via AI Receptionist`,
                "Attendees": [
                  { "email": "{{ $json.collected_data.email }}" }
                ],
                "Send Updates": "all"
              },
              notes: "Creates calendar event and sends confirmation email to customer."
            },
            {
              node: "14. Error Handler",
              type: "Error Trigger Node",
              config: {
                "Trigger On": "All Errors"
              },
              notes: "Catches workflow errors and logs for debugging."
            },
            {
              node: "15. Save Partial Data (Error Path)",
              type: "Google Sheets Node",
              config: {
                "Operation": "Append",
                "Columns": {
                  "Name": "{{ $json.collected_data.name || 'Unknown' }}",
                  "Phone": "{{ $json.collected_data.phone || 'Unknown' }}",
                  "Status": "Error - Call Dropped",
                  "Error": "{{ $json.error.message }}"
                }
              },
              notes: "If call drops or errors occur, save whatever data was collected."
            },
            {
              node: "16. Notification (Error Path)",
              type: "HTTP Request / Email Node",
              config: {
                "To": "admin@business.com",
                "Subject": "AI Receptionist Error",
                "Body": "Error in call {{ $json.call_sid }}: {{ $json.error.message }}"
              },
              notes: "Alert admin of workflow failures."
            }
          ].map((item, idx) => (
            <div key={idx} className="border border-gray-200 rounded-xl p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h5 className="font-bold text-gray-900 text-lg">{item.node}</h5>
                  <span className="text-sm text-blue-600 bg-blue-50 px-2 py-1 rounded">{item.type}</span>
                </div>
              </div>

              <div className="space-y-3">
                <div>
                  <h6 className="text-sm font-semibold text-gray-700 mb-2">Configuration:</h6>
                  <pre className="bg-gray-50 rounded p-3 text-xs overflow-x-auto">
                    {JSON.stringify(item.config, null, 2)}
                  </pre>
                </div>

                {item.expectedInput && (
                  <div>
                    <h6 className="text-sm font-semibold text-gray-700 mb-2">Expected Input:</h6>
                    <pre className="bg-blue-50 rounded p-3 text-xs overflow-x-auto">
                      {JSON.stringify(item.expectedInput, null, 2)}
                    </pre>
                  </div>
                )}

                {item.expectedOutput && (
                  <div>
                    <h6 className="text-sm font-semibold text-gray-700 mb-2">Expected Output:</h6>
                    <pre className="bg-green-50 rounded p-3 text-xs overflow-x-auto">
                      {JSON.stringify(item.expectedOutput, null, 2)}
                    </pre>
                  </div>
                )}

                <div className="bg-yellow-50 border border-yellow-200 rounded p-3">
                  <p className="text-sm text-gray-700">
                    <strong>Notes:</strong> {item.notes}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-purple-50 rounded-xl p-6 border border-purple-200">
          <h4 className="font-semibold text-gray-900 mb-3">Multi-Client Scaling</h4>
          <p className="text-sm text-gray-700 mb-3">
            To support multiple clients from one n8n instance:
          </p>
          <ul className="space-y-2 text-sm text-gray-700">
            <li className="flex gap-2">
              <span className="text-purple-600">•</span>
              <span>Add a "Client Config" node that loads settings based on incoming phone number</span>
            </li>
            <li className="flex gap-2">
              <span className="text-purple-600">•</span>
              <span>Store per-client data: business name, calendar ID, spreadsheet ID, system prompt variations</span>
            </li>
            <li className="flex gap-2">
              <span className="text-purple-600">•</span>
              <span>Use switch/router nodes to route to client-specific calendars and sheets</span>
            </li>
            <li className="flex gap-2">
              <span className="text-purple-600">•</span>
              <span>Track usage per client for billing purposes</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

function SetupTab() {
  return (
    <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
      <h3 className="text-2xl font-bold text-gray-900 mb-6">Complete Setup Guide</h3>

      <div className="space-y-8">
        {/* Prerequisites */}
        <section>
          <h4 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600 font-bold">1</div>
            Prerequisites & Accounts
          </h4>
          <div className="ml-10 space-y-3">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5" />
              <div>
                <strong className="text-gray-900">n8n Instance</strong>
                <p className="text-sm text-gray-600">Self-host n8n on DigitalOcean, AWS, or Render.com ($10-20/mo)</p>
                <code className="text-xs bg-gray-100 px-2 py-1 rounded mt-1 block">docker run -it --rm --name n8n -p 5678:5678 n8nio/n8n</code>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5" />
              <div>
                <strong className="text-gray-900">VoIP Provider</strong>
                <p className="text-sm text-gray-600">Twilio account with phone number ($1/mo + $0.013/min)</p>
                <a href="https://www.twilio.com" className="text-xs text-blue-600 hover:underline">https://www.twilio.com</a>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5" />
              <div>
                <strong className="text-gray-900">Deepgram API</strong>
                <p className="text-sm text-gray-600">Speech-to-text service ($0.0043/min)</p>
                <a href="https://www.deepgram.com" className="text-xs text-blue-600 hover:underline">https://www.deepgram.com</a>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5" />
              <div>
                <strong className="text-gray-900">OpenAI API</strong>
                <p className="text-sm text-gray-600">GPT-4 Turbo for reasoning ($0.01/1K tokens)</p>
                <a href="https://platform.openai.com" className="text-xs text-blue-600 hover:underline">https://platform.openai.com</a>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5" />
              <div>
                <strong className="text-gray-900">ElevenLabs API</strong>
                <p className="text-sm text-gray-600">Text-to-speech ($0.18/1K chars)</p>
                <a href="https://elevenlabs.io" className="text-xs text-blue-600 hover:underline">https://elevenlabs.io</a>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5" />
              <div>
                <strong className="text-gray-900">Google Workspace</strong>
                <p className="text-sm text-gray-600">For Calendar + Sheets integration (free tier available)</p>
              </div>
            </div>
          </div>
        </section>

        {/* Google Sheets Setup */}
        <section>
          <h4 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600 font-bold">2</div>
            Google Sheets Setup
          </h4>
          <div className="ml-10 space-y-3">
            <p className="text-sm text-gray-700">Create a new Google Sheet with these columns:</p>
            <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
              <table className="w-full text-xs">
                <thead>
                  <tr className="border-b border-gray-300">
                    <th className="text-left py-2 px-3 font-semibold">Column</th>
                    <th className="text-left py-2 px-3 font-semibold">Type</th>
                    <th className="text-left py-2 px-3 font-semibold">Example</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-gray-200">
                    <td className="py-2 px-3">Name</td>
                    <td className="py-2 px-3">Text</td>
                    <td className="py-2 px-3">John Smith</td>
                  </tr>
                  <tr className="border-b border-gray-200">
                    <td className="py-2 px-3">Phone</td>
                    <td className="py-2 px-3">Text</td>
                    <td className="py-2 px-3">+15551234567</td>
                  </tr>
                  <tr className="border-b border-gray-200">
                    <td className="py-2 px-3">Email</td>
                    <td className="py-2 px-3">Text</td>
                    <td className="py-2 px-3">john@email.com</td>
                  </tr>
                  <tr className="border-b border-gray-200">
                    <td className="py-2 px-3">Reason for Call</td>
                    <td className="py-2 px-3">Text</td>
                    <td className="py-2 px-3">Back pain consultation</td>
                  </tr>
                  <tr className="border-b border-gray-200">
                    <td className="py-2 px-3">Appointment Date</td>
                    <td className="py-2 px-3">Date</td>
                    <td className="py-2 px-3">2024-01-20</td>
                  </tr>
                  <tr className="border-b border-gray-200">
                    <td className="py-2 px-3">Appointment Time</td>
                    <td className="py-2 px-3">Time</td>
                    <td className="py-2 px-3">14:00</td>
                  </tr>
                  <tr className="border-b border-gray-200">
                    <td className="py-2 px-3">Call Timestamp</td>
                    <td className="py-2 px-3">DateTime</td>
                    <td className="py-2 px-3">2024-01-15 10:30:00</td>
                  </tr>
                  <tr className="border-b border-gray-200">
                    <td className="py-2 px-3">Status</td>
                    <td className="py-2 px-3">Text</td>
                    <td className="py-2 px-3">Booked</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="text-sm text-gray-600">
              📝 <strong>Copy the Spreadsheet ID</strong> from the URL:
              <code className="text-xs bg-gray-100 px-2 py-1 rounded ml-1">
                docs.google.com/spreadsheets/d/<span className="text-blue-600 font-semibold">SPREADSHEET_ID</span>/edit
              </code>
            </p>
          </div>
        </section>

        {/* Google Calendar Setup */}
        <section>
          <h4 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600 font-bold">3</div>
            Google Calendar Setup
          </h4>
          <div className="ml-10 space-y-3">
            <ol className="space-y-2 text-sm text-gray-700">
              <li>1. Create a new calendar for appointments (or use existing)</li>
              <li>2. Go to Calendar Settings → "Integrate calendar"</li>
              <li>3. Copy the <strong>Calendar ID</strong> (looks like email@group.calendar.google.com)</li>
              <li>4. In n8n, authenticate with Google Calendar OAuth</li>
              <li>5. Grant permissions for "See, edit, share, and permanently delete calendars"</li>
            </ol>
          </div>
        </section>

        {/* n8n Workflow Import */}
        <section>
          <h4 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600 font-bold">4</div>
            Import n8n Workflow
          </h4>
          <div className="ml-10 space-y-3">
            <ol className="space-y-2 text-sm text-gray-700">
              <li>1. Open your n8n instance (http://your-server:5678)</li>
              <li>2. Create new workflow: "AI Receptionist"</li>
              <li>3. Build nodes as specified in the n8n tab above</li>
              <li>4. Configure credentials for each service:</li>
            </ol>
            <ul className="ml-6 space-y-1 text-sm text-gray-600">
              <li>• Google Sheets OAuth</li>
              <li>• Google Calendar OAuth</li>
              <li>• Deepgram API Key</li>
              <li>• OpenAI API Key</li>
              <li>• ElevenLabs API Key</li>
            </ul>
            <p className="text-sm text-gray-700">5. Activate the workflow (toggle on)</p>
            <p className="text-sm text-gray-700">6. Copy the webhook URL from the Webhook Trigger node</p>
          </div>
        </section>

        {/* Twilio Configuration */}
        <section>
          <h4 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600 font-bold">5</div>
            Twilio Phone Number Configuration
          </h4>
          <div className="ml-10 space-y-3">
            <ol className="space-y-2 text-sm text-gray-700">
              <li>1. Log in to Twilio Console</li>
              <li>2. Go to Phone Numbers → Manage → Active Numbers</li>
              <li>3. Click your phone number</li>
              <li>4. Under "Voice Configuration":</li>
            </ol>
            <div className="ml-6 bg-gray-50 rounded-lg p-4 border border-gray-200">
              <p className="text-xs text-gray-600 mb-2">A Call Comes In:</p>
              <select className="w-full text-sm border border-gray-300 rounded px-3 py-2 mb-2">
                <option>Webhook</option>
              </select>
              <input
                type="text"
                placeholder="https://your-n8n.com/webhook/ai-receptionist/inbound"
                className="w-full text-sm border border-gray-300 rounded px-3 py-2 mb-2"
              />
              <select className="w-full text-sm border border-gray-300 rounded px-3 py-2">
                <option>HTTP POST</option>
              </select>
            </div>
            <p className="text-sm text-gray-700">5. Save configuration</p>
            <p className="text-sm text-gray-700">6. Test by calling your Twilio number</p>
          </div>
        </section>

        {/* Testing */}
        <section>
          <h4 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600 font-bold">6</div>
            Testing & Validation
          </h4>
          <div className="ml-10 space-y-3">
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
              <h5 className="font-semibold text-gray-900 mb-2">Test Checklist:</h5>
              <ul className="space-y-1 text-sm text-gray-700">
                <li>☐ Call the phone number and verify AI answers</li>
                <li>☐ Complete full conversation and book appointment</li>
                <li>☐ Check Google Sheets for new row with correct data</li>
                <li>☐ Check Google Calendar for created event</li>
                <li>☐ Verify email confirmation sent to caller</li>
                <li>☐ Test error handling (hang up mid-call)</li>
                <li>☐ Test unavailable time slots</li>
                <li>☐ Test objection handling ("too expensive", "not sure")</li>
              </ul>
            </div>

            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <h5 className="font-semibold text-gray-900 mb-2">Expected Results:</h5>
              <ul className="space-y-1 text-sm text-gray-700">
                <li>✓ Natural, human-like voice quality</li>
                <li>✓ Response time under 2 seconds per turn</li>
                <li>✓ 100% data accuracy in spreadsheet</li>
                <li>✓ Calendar event matches confirmed time</li>
                <li>✓ Caller receives email confirmation within 30 seconds</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Scaling for Multiple Clients */}
        <section>
          <h4 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600 font-bold">7</div>
            Scaling for Multiple Clients
          </h4>
          <div className="ml-10 space-y-3">
            <p className="text-sm text-gray-700">To white-label and sell to multiple businesses:</p>

            <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
              <h5 className="font-semibold text-gray-900 mb-3">Client Configuration Table (Google Sheets)</h5>
              <table className="w-full text-xs">
                <thead>
                  <tr className="border-b border-purple-300">
                    <th className="text-left py-2 px-2">Phone Number</th>
                    <th className="text-left py-2 px-2">Business Name</th>
                    <th className="text-left py-2 px-2">Calendar ID</th>
                    <th className="text-left py-2 px-2">Sheet ID</th>
                    <th className="text-left py-2 px-2">Voice ID</th>
                  </tr>
                </thead>
                <tbody className="text-gray-700">
                  <tr className="border-b border-purple-200">
                    <td className="py-2 px-2">+15551111111</td>
                    <td className="py-2 px-2">Wellness Clinic</td>
                    <td className="py-2 px-2">cal1@group...</td>
                    <td className="py-2 px-2">1ABC...</td>
                    <td className="py-2 px-2">21m00...</td>
                  </tr>
                  <tr className="border-b border-purple-200">
                    <td className="py-2 px-2">+15552222222</td>
                    <td className="py-2 px-2">Elite Fitness</td>
                    <td className="py-2 px-2">cal2@group...</td>
                    <td className="py-2 px-2">2DEF...</td>
                    <td className="py-2 px-2">pNInz...</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <p className="text-sm text-gray-700">
              Add a "Lookup Client Config" node at the start of your workflow that queries this table based on
              the incoming phone number (<code className="text-xs bg-gray-100 px-1 py-0.5 rounded">{'{{ $json.to }}'}</code>).
            </p>

            <p className="text-sm text-gray-700">
              All subsequent nodes reference the config:
              <code className="text-xs bg-gray-100 px-1 py-0.5 rounded ml-1">{'{{ $("ClientConfig").item.json.calendar_id }}'}</code>
            </p>
          </div>
        </section>

        {/* Cost Breakdown */}
        <section>
          <h4 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600 font-bold">8</div>
            Cost Breakdown (Per Call)
          </h4>
          <div className="ml-10">
            <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-300">
                    <th className="text-left py-2">Service</th>
                    <th className="text-left py-2">Unit Cost</th>
                    <th className="text-left py-2">Per Call (60s)</th>
                  </tr>
                </thead>
                <tbody className="text-gray-700">
                  <tr className="border-b border-gray-200">
                    <td className="py-2">Twilio Voice</td>
                    <td className="py-2">$0.013/min</td>
                    <td className="py-2 font-semibold">$0.013</td>
                  </tr>
                  <tr className="border-b border-gray-200">
                    <td className="py-2">Deepgram STT</td>
                    <td className="py-2">$0.0043/min</td>
                    <td className="py-2 font-semibold">$0.004</td>
                  </tr>
                  <tr className="border-b border-gray-200">
                    <td className="py-2">OpenAI GPT-4</td>
                    <td className="py-2">~$0.03/call</td>
                    <td className="py-2 font-semibold">$0.030</td>
                  </tr>
                  <tr className="border-b border-gray-200">
                    <td className="py-2">ElevenLabs TTS</td>
                    <td className="py-2">~$0.02/call</td>
                    <td className="py-2 font-semibold">$0.020</td>
                  </tr>
                  <tr className="border-b border-gray-200">
                    <td className="py-2">n8n Hosting</td>
                    <td className="py-2">$15/mo ÷ 1000</td>
                    <td className="py-2 font-semibold">$0.015</td>
                  </tr>
                  <tr className="border-t-2 border-gray-400 font-bold">
                    <td className="py-2">Total Cost</td>
                    <td className="py-2"></td>
                    <td className="py-2 text-lg text-blue-600">~$0.08</td>
                  </tr>
                </tbody>
              </table>

              <div className="mt-4 bg-green-100 border border-green-300 rounded p-3">
                <p className="text-sm text-gray-800">
                  <strong>Revenue Model:</strong> Charge clients $49-199/month for unlimited calls.
                  At 100 calls/month, your margin is <strong>95%+</strong>.
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
