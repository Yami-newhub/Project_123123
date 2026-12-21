JARVIS — MISSION 006

DESKTOP FOUNDATION & PROJECT BOOTSTRAP

Mission Type: Practical Development / Project Bootstrap
Priority: High
Date: 2026-12-22
Project: JARVIS Local AI Desktop Assistant
Previous Missions: 001, 001B, 002, 003, 004, 005
Current Status: Architecture decisions accepted; transition from research to implementation.

⸻

1. YOUR ROLE

You are acting as:

* Senior Software Architect
* Lead Desktop Application Engineer
* Python Backend Engineer
* React / TypeScript Engineer
* Local AI Infrastructure Engineer
* Security Architect
* DevOps and Environment Engineer

Your task is to begin creating the actual JARVIS application foundation.

Do not produce another general architecture research report.

The objective is to create a real, organized, maintainable project with initial source files and documentation.

The user is the project owner. Critical decisions and system modifications require explicit user approval.

⸻

2. ACCEPTED ARCHITECTURE DECISIONS

The following decisions are confirmed and must be respected.

2.1 AI Model Architecture

The project will use a two-model architecture:

Main Model

* Target class: 8B–12B.
* Responsible for everyday interaction, planning, orchestration, memory interaction, tool calling and general assistance.
* Initial candidates:
    * Qwen3-8B
    * Gemma 4 E4B
* Final selection will be made through controlled benchmarking.

Heavy Coding Model

* A separate, more powerful local model.
* Responsible for complex programming, architecture, debugging, refactoring and difficult development tasks.
* It will be integrated later.
* Do not download or install it in this mission.

Model Execution Policy

* Initially assume one active model at a time.
* The system must support loading and unloading models dynamically.
* The future Model Router must select models based on task complexity, available resources and model capabilities.
* Do not assume multiple large models can remain loaded simultaneously.

2.2 Existing Strata Model

The user’s current Qwen4 model running through Strata is a separate, valuable installation.

STRICT:

* Do not stop Strata.
* Do not unload its model.
* Do not modify its configuration.
* Do not replace its files.
* Do not use it as the mandatory JARVIS main model.
* Do not access its credentials or secrets.
* Do not perform inference or benchmark it during this mission.

Its possible future integration through the local API remains undecided.

2.3 Local-Only AI

All AI inference must run locally.

No:

* OpenAI cloud inference.
* Claude cloud inference.
* Gemini cloud inference.
* Other external AI inference APIs.
* Cloud AI API keys.
* Required cloud services.

Online mode may access the internet for explicitly permitted information retrieval, documentation, websites and updates. AI inference must remain local.

Offline mode must eventually enforce real network isolation for JARVIS-controlled operations, allowing necessary loopback communication.

⸻

3. TARGET TECHNOLOGY STACK

Validate this proposed stack against the actual environment.

Desktop

* Tauri 2
* React
* TypeScript
* Vite

Backend

* Python
* FastAPI
* Pydantic

Local AI Runtime

* llama.cpp
* GGUF model support
* OpenAI-compatible local API adapter where appropriate

Memory

* SQLite
* SQLite FTS5
* Future local vector search

Architecture

* Modular backend
* Clear API boundaries
* Independent Security Core
* Model Manager
* Model Router
* Agent Orchestrator

Do not silently replace these technologies.

If a technical incompatibility is discovered, document it and recommend an alternative with evidence.

The stack is a proposed project baseline, not permission to install software.

⸻

4. MISSION OBJECTIVES

Complete the following objectives in order.

OBJECTIVE 1 — Verify Development Environment

Perform a fresh read-only inspection.

Check:

* Windows version and build.
* Python version.
* Node.js.
* npm.
* pnpm.
* yarn.
* Rust.
* Cargo.
* Git.
* CMake.
* Microsoft Visual Studio Build Tools.
* WebView2 Runtime.
* Relevant Windows SDK components.
* Available disk space.
* Available RAM.
* Available VRAM.
* Current CPU and GPU load.
* Existing development directories.
* Existing JARVIS directories, if any.

Check whether the required tools are installed and usable, not merely whether executables exist.

Do not assume previous audit findings are still current.

Do not stop or interfere with Strata.

Produce an environment readiness table:

Component	Installed	Version	Functional	Required action

Clearly separate:

* Confirmed.
* Not installed.
* Unknown.
* Needs user approval.

OBJECTIVE 2 — Establish Project Directory

Target project location:

C:\Jarvis

Before creating anything:

* Check whether this directory already exists.
* Inspect existing contents.
* Never overwrite existing files.
* Never delete or rename existing user files.
* If an existing JARVIS project is found, preserve it and report its contents.
* If the target directory is unavailable, report the issue and recommend a safe alternative.

If safe, create the initial project structure.

Suggested structure:

C:\Jarvis
│
├── apps
│   └── desktop
│       ├── src
│       ├── src-tauri
│       ├── public
│       └── package.json
│
├── backend
│   ├── app
│   │   ├── api
│   │   ├── core
│   │   ├── agents
│   │   ├── models
│   │   ├── memory
│   │   ├── security
│   │   ├── tools
│   │   └── services
│   └── tests
│
├── config
│
├── data
│
├── logs
│
├── models
│
├── scripts
│
├── docs
│
├── backups
│
├── .gitignore
│
└── README.md

You may adjust this structure when technically justified, but explain the changes.

Do not put model weights or Strata files into this directory.

Do not create a Git repository if Git is unavailable. Record this as a pending action.

OBJECTIVE 3 — Create the Initial Application Foundation

Create the first source files and project manifests without requiring installation of new system software.

The objective is a minimal, modular application skeleton.

Desktop frontend

Prepare:

* React + TypeScript entry point.
* Main application component.
* Global styles.
* Basic routing or section structure.
* Sidebar navigation.
* Main content area.
* Theme variables.
* Basic application state structure.

The first interface should contain these sections:

1. Chat
2. History
3. Tasks
4. Projects
5. Models
6. Agents
7. Activity Monitor
8. Security
9. Settings

Design direction:

* Premium dark interface.
* Minimalist visual language.
* Glass-like surfaces used selectively.
* Clear typography.
* Modern spacing.
* Responsive layout.
* No excessive visual effects.
* No heavy 3D avatar implementation yet.

The interface must be designed as the foundation for future expansion.

Backend

Prepare:

* FastAPI application entry point.
* Configuration module.
* Logging initialization.
* Health endpoint.
* API versioning structure.
* Basic service registration.
* Error handling.
* Pydantic settings or equivalent configuration structure.

Initial health endpoint:

GET /api/v1/health

It should return:

* Application status.
* Application version.
* Backend status.
* AI runtime connection status (unknown/disconnected until configured).
* Current operating mode.

Do not claim that a model is connected when it is not.

Configuration

Prepare safe configuration defaults.

Do not store secrets in source code.

Do not place real API keys, passwords or credentials into files.

Do not hardcode the current Strata API key.

Documentation

Create:

* README.md
* docs/PROJECT_STRUCTURE.md
* docs/ARCHITECTURE_OVERVIEW.md
* docs/DEVELOPMENT_SETUP.md
* docs/SECURITY_BASELINE.md
* docs/NEXT_STEPS.md

Document confirmed implementation versus planned functionality.

⸻

5. FUTURE MODULE INTERFACES

The project must be designed to support these modules.

Do not implement every module in this mission.

Model Manager

Responsibilities:

* Model registry.
* Model metadata.
* Model import.
* Model installation lifecycle.
* Model removal lifecycle.
* Runtime adapters.
* Model loading/unloading.
* Context configuration.
* Quantization metadata.
* Resource requirements.
* Capability metadata.
* Model availability and health.

Intelligent Model Router

Responsibilities:

* Classify task complexity.
* Select an appropriate model.
* Consider current resource availability.
* Avoid unnecessary model switching.
* Support fallback behavior.
* Log routing decisions.

Agent Orchestrator

Responsibilities:

* Main JARVIS coordinator.
* Task planning.
* Specialist delegation.
* Agent status.
* Result aggregation.
* Conflict resolution.
* Verification requirements.

Specialist roles planned:

* Project Manager.
* Research Agent.
* Coding Agent.
* Code Review Agent.
* Testing Agent.
* Verification Agent.
* Security Agent.
* Memory Agent.
* Desktop Agent.
* Browser Agent.

These are logical agent roles, not necessarily separate model processes.

Security Core

Security must not depend solely on LLM instructions.

Planned levels:

* L0: Read-only.
* L1: Ordinary reversible actions.
* L2: System modifications requiring confirmation.
* L3: Critical actions requiring explicit confirmation and additional checks.

No agent may grant itself additional permissions.

Memory

Planned:

* SQLite conversation history.
* Original message preservation.
* Full-text search.
* Project context.
* Decisions.
* Tasks.
* Future local semantic search.

Do not store only summaries and discard original conversations.

⸻

6. SECURITY AND CHANGE CONTROL

This mission authorizes:

* Read-only environment inspection.
* Creation of the C:\Jarvis directory if safe.
* Creation of new project directories.
* Creation of new source files.
* Creation of documentation and manifests.
* Non-destructive local validation that does not require installing software.

This mission DOES NOT authorize:

* Installing Node.js, Rust, Git, CMake or other software.
* Installing Python packages globally.
* Installing AI models.
* Downloading large files.
* Changing Windows settings.
* Editing system PATH.
* Editing firewall rules.
* Changing network configuration.
* Modifying Strata.
* Stopping processes.
* Changing GPU drivers.
* Deleting or overwriting existing files.
* Running scripts with administrator privileges.
* Changing security settings.
* Creating scheduled tasks or startup services.

If a dependency is missing, document the exact recommended installation and why it is needed.

Wait for owner approval before installation.

⸻

7. RESOURCE MANAGEMENT

The user’s hardware:

* Intel Core i5-12400.
* NVIDIA RTX 3050 8GB.
* 16GB DDR4 RAM.
* 500GB NVMe SSD.

The user wants maximum JARVIS performance while retaining desktop responsiveness.

Do not implement fixed resource quotas.

Future resource manager must consider:

* Physical RAM.
* Committed memory.
* Pagefile.
* VRAM.
* GPU temperature.
* CPU load.
* Model loading requirements.
* Runtime overhead.
* KV cache.
* Desktop responsiveness.
* Active applications and gaming.

For this mission:

* Do not perform heavy inference.
* Do not download models.
* Do not run stress tests.
* Do not compete with Strata for resources.

⸻

8. VALIDATION

Perform only validation possible with currently installed tools.

Examples:

* Inspect generated file structure.
* Validate JSON manifests.
* Check Python syntax if Python is available.
* Check imports only when safe and dependencies already exist.
* Check TypeScript syntax only if an appropriate tool is already installed.
* Check that frontend and backend files are internally consistent.

Do not claim a successful build if the toolchain is missing.

Do not claim the app is running if it has not been launched.

Every validation must include:

* Command or method.
* Actual result.
* Pass/fail/blocked.
* Explanation.

⸻

9. REQUIRED FINAL REPORT

Produce:

JARVIS-MISSION-006-DESKTOP-FOUNDATION-REPORT.md

Include these sections:

1. Executive Summary.
2. Current Environment Readiness.
3. Existing Project Inspection.
4. Created Project Directory.
5. Created Files.
6. Frontend Foundation.
7. Backend Foundation.
8. Configuration and Dependencies.
9. Validation Results.
10. Security Review.
11. Resource Impact.
12. Missing Dependencies.
13. Blockers.
14. Recommended Next Mission.
15. Exact Owner Decisions Required.

For every created file, include:

* Full path.
* Purpose.
* Status.
* Whether it has been validated.

Provide a list of all changes made.

Clearly distinguish:

* Implemented.
* Created but not tested.
* Planned.
* Blocked.
* Requires owner approval.

⸻

10. SUCCESS CRITERIA

MISSION 006 is successful when:

1. The actual JARVIS project directory has been safely established.
2. Initial frontend source files have been created.
3. Initial backend source files have been created.
4. The architecture supports future Model Manager and Model Router integration.
5. The architecture supports the planned multi-agent system.
6. Initial documentation exists.
7. No existing user data has been overwritten.
8. Strata remains untouched.
9. No unauthorized installations or system modifications occurred.
10. All actions and validation results are documented.

Do not expand the mission into unrelated research.

Do not attempt to implement the entire JARVIS system at once.

Focus on creating a clean, functional foundation that we can incrementally develop.

END OF MISSION 006