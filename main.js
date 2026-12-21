JARVIS — MISSION 005

DEEP COMPARATIVE MODEL SELECTION & BENCHMARK PLAN

Mission type: Research / Technical Analysis / Read-only
Project: JARVIS Local AI Assistant
Mission status: Authorized for investigation and report generation only
Implementation status: NOT AUTHORIZED
Primary objective: Select the most effective local AI model strategy for the owner’s actual PC, based on verified specifications, realistic hardware constraints, and measurable benchmark criteria.

⸻

0. CRITICAL RULES — MUST FOLLOW

This mission is strictly research-only.

You MUST NOT:

* Download any model weights or model files.
* Install software, runtimes, drivers, packages, or dependencies.
* Modify Windows settings, environment variables, registry, firewall, or network settings.
* Modify, remove, move, rename, or overwrite existing files.
* Modify the existing Strata installation or its model.
* Start any model inference benchmark that could significantly consume system resources.
* Stop or unload the owner’s current Strata model.
* Send data to cloud AI services.
* Use cloud inference, cloud AI APIs, or external AI providers.

You MAY:

* Inspect publicly available model cards, documentation, licenses, benchmarks, GitHub repositories, and technical publications.
* Analyze model architectures, quantization formats, VRAM/RAM requirements, context limits, and inference runtimes.
* Inspect existing system information using read-only methods.
* Prepare benchmark scripts and test scenarios as text in the report, but do not execute them.
* Make recommendations, provided that facts, estimates, and assumptions are clearly separated.

Absolute architectural requirement: JARVIS must use local inference. Online mode may use approved internet access for research, documentation, and ordinary web tools, but AI inference must remain local. Offline mode must retain core functionality without internet.

The existing Strata model is a separate, valuable installation. It is NOT the JARVIS model and must remain untouched.

⸻

1. VERIFIED HARDWARE BASELINE — RECONFIRM READ-ONLY

Previous audits reported the following hardware:

* OS: Windows 11 Pro x64, Build 26300.
* CPU: Intel Core i5-12400, 6 cores / 12 threads.
* GPU: NVIDIA GeForce RTX 3050, 8 GB VRAM.
* RAM: 16 GB DDR4, previously reported as 2×8 GB, 2400 MHz.
* Storage: MSI M450 NVMe, approximately 500 GB.
* Python: 3.12.10.
* NVIDIA driver: previously reported as 610.88.
* Existing Strata installation: version 0.1.84 was previously inferred.
* Existing Strata model: Qwen4-35B-A3B-Compact, running through Strata’s proprietary environment.

IMPORTANT:
These values are historical audit findings. Reconfirm what can be checked safely. Do not assume the previous report is still fully current.

Report:

1. Confirmed hardware facts.
2. Historical facts that could not be reconfirmed.
3. Unknowns that require a later inspection.
4. Resource constraints caused by the current Strata model.
5. Whether the machine has enough free RAM and VRAM for any meaningful model test without interfering with Strata.

Do not stop Strata to obtain a cleaner baseline.

⸻

2. WHAT WE ARE OPTIMIZING FOR

We are not selecting a model merely for conversation.

JARVIS is intended to be a complete local desktop AI system with a central orchestrator and specialist agents.

The main model must be capable of:

1. Understanding and responding naturally in Russian.
2. Following complex instructions over long conversations.
3. Multi-step reasoning and planning.
4. Breaking large tasks into smaller executable steps.
5. Selecting and calling tools reliably.
6. Producing valid structured outputs, including JSON.
7. Working with Windows automation tools.
8. Understanding code and software architecture.
9. Writing, debugging, reviewing, and refactoring code.
10. Detecting contradictions and admitting uncertainty.
11. Cooperating with specialist agents.
12. Maintaining consistency across long-running projects.
13. Working efficiently with local memory and retrieval systems.
14. Operating in both Online and Offline modes.
15. Remaining responsive enough for everyday desktop use.

The model does not need to perform every task itself. It must cooperate with the JARVIS architecture and delegate specialist work when appropriate.

⸻

3. RESEARCH THE CURRENT MODEL LANDSCAPE

Investigate the latest relevant openly available models as of the date of this mission.

Do not limit research to the previously mentioned Qwen3-8B or Qwen3-14B.

Find candidates from multiple model families.

At minimum, investigate:

* Qwen model family, including newer generations and relevant 7B–14B-class models.
* Qwen Coder models, including newer coding-oriented versions.
* Gemma model family, including relevant small models.
* DeepSeek distilled or compact models suitable for local inference.
* Mistral models suitable for local use.
* Other promising open-weight models with strong reasoning, coding, or tool-use capabilities.

Include MoE models where technically relevant.

Do not include enormous models simply because their benchmark scores are impressive. Explain whether they are realistically usable on this hardware.

For each candidate, identify:

* Exact model name and version.
* Release date.
* Developer.
* Architecture: dense or MoE.
* Total parameter count.
* Active parameter count, if MoE.
* Native context length.
* Supported languages and Russian-language evidence.
* Reasoning capabilities.
* Coding capabilities.
* Tool-calling capabilities.
* Structured-output reliability.
* Available quantized formats.
* License and commercial-use restrictions.
* Official model card.
* Official repository.
* Relevant independent benchmarks.
* Known limitations.

Use primary sources wherever possible:

* Official model cards.
* Official repositories.
* Technical documentation.
* Research papers.
* Reproducible benchmark reports.

Clearly distinguish vendor-reported benchmarks from independent benchmarks and individual user performance reports.

Do not treat benchmark rankings as proof that a model will perform equally well on our PC.

⸻

4. HARDWARE FIT ANALYSIS

This is one of the most important parts of the mission.

For each promising candidate, estimate the actual requirements for:

* Model weights in VRAM.
* Model weights in system RAM.
* Runtime overhead.
* KV cache.
* Context length.
* GPU layer offloading.
* CPU inference load.
* Windows memory overhead.
* Peak memory usage.
* Model loading time.
* Model unloading time.
* Expected generation speed.

Analyze at least these context configurations where supported:

* 4K.
* 8K.
* 16K.
* 32K.

Do not assume that a model’s advertised maximum context is practical on an 8 GB GPU.

For every candidate, compare:

1. Q4 quantization.
2. Q5 quantization where available.
3. Q6 or Q8 only when technically reasonable.
4. Other relevant formats if they offer a meaningful quality/performance advantage.

Do not recommend extremely aggressive quantization without discussing quality degradation.

For every model, provide:

* Estimated weight size.
* Estimated total VRAM use.
* Estimated total RAM use.
* Expected GPU offloading requirements.
* Expected CPU load.
* Expected context limit under realistic memory constraints.
* Whether it can operate without exhausting system RAM.
* Whether it is suitable for the owner’s PC.

Use ranges rather than false precision.

Explicitly account for the fact that the PC has only 16 GB of RAM.

Important: A model file fitting into VRAM does not mean the complete inference workload fits into VRAM. Account for KV cache and runtime overhead.

⸻

5. INFERENCE RUNTIME COMPARISON

Research suitable local inference engines.

At minimum investigate:

* llama.cpp.
* Ollama.
* LM Studio.
* Other technically relevant local inference runtimes.

Compare:

* NVIDIA CUDA support.
* RTX 3050 compatibility.
* GGUF support.
* Quantization support.
* GPU offloading.
* KV cache quantization.
* OpenAI-compatible local API.
* API authentication options.
* Model loading and unloading.
* Runtime resource reporting.
* Windows compatibility.
* Offline operation.
* Stability.
* Integration with a Python backend.
* Integration with the future JARVIS Model Service.

Recommend a runtime based on JARVIS requirements, not popularity.

Do not install anything.

⸻

6. MODEL ROLE STRATEGY

Analyze three possible strategies.

Strategy A — One universal model

One main model performs most reasoning, coding, planning, and tool selection.

Strategy B — Main model + specialist coding model

A general-purpose model acts as the JARVIS brain, while a separate coding model is loaded only when necessary.

Strategy C — Main model + dynamically loaded specialist models

The system has a model registry and several available models, but loads only the model required for the current task.

For each strategy, evaluate:

* Quality.
* Speed.
* RAM and VRAM usage.
* Model switching overhead.
* Complexity.
* Reliability.
* Compatibility with multi-agent architecture.
* Behavior during gaming.
* Behavior when the user is actively using the desktop.

Do not assume multiple large models can remain loaded simultaneously.

The architecture should allow future parallel inference if hardware is upgraded, but initial implementation may use one active inference model at a time.

Recommend the best initial strategy and explain why.

⸻

7. AGENTIC AND TOOL-CALLING CAPABILITIES

JARVIS is not just a chatbot. It must operate tools.

Investigate whether each candidate can reliably:

* Select the correct tool.
* Produce valid arguments.
* Follow a strict tool schema.
* Avoid inventing unavailable tools.
* Handle tool errors.
* Continue after tool execution.
* Interpret tool results.
* Avoid repeated or unnecessary tool calls.
* Stop when a task is complete.
* Respect permission boundaries.
* Work with multiple specialist agents.

Look for real tool-calling benchmarks where possible.

Distinguish native tool-calling support from prompt-based JSON generation.

Prepare a proposed test set containing at least 15 tool-use scenarios.

Examples:

* Open an approved application.
* Search a local project directory.
* Read a file without modifying it.
* Create a task in the local task system.
* Ask a specialist agent to review code.
* Handle a failed tool call.
* Refuse a prohibited operation.
* Request confirmation before a critical operation.

Do not actually execute these scenarios.

⸻

8. CODING AND SOFTWARE DEVELOPMENT CAPABILITIES

JARVIS must eventually build and maintain software projects.

Compare candidates on:

* Python.
* JavaScript.
* TypeScript.
* React.
* Node.js.
* Rust.
* PowerShell.
* SQL.
* API integration.
* Debugging.
* Refactoring.
* Test generation.
* Architecture design.
* Reading unfamiliar codebases.
* Understanding multi-file projects.
* Finding inefficient implementations.
* Identifying security issues.

Prepare at least 15 coding test scenarios.

Include:

* Writing a small function.
* Debugging a broken function.
* Understanding an unfamiliar repository.
* Designing a small REST API.
* Writing unit tests.
* Finding a security vulnerability.
* Refactoring inefficient code.
* Explaining an error log.
* Reviewing a pull request.
* Generating a multi-file project plan.

Do not execute the tests or create actual projects.

⸻

9. RUSSIAN LANGUAGE AND REASONING

Russian is a priority.

Prepare a comparison methodology for:

* Natural Russian conversation.
* Complex technical explanations.
* Following long Russian instructions.
* Multi-step reasoning.
* Ambiguous requests.
* Contradiction detection.
* Accurate summarization.
* Maintaining context.
* Knowing when to ask for clarification.
* Admitting that information is unknown.

Do not rely only on English-language benchmark results.

Prepare at least 10 Russian-language test prompts.

⸻

10. DYNAMIC RESOURCE MANAGEMENT COMPATIBILITY

JARVIS must dynamically manage available resources.

The owner does not want a fixed permanent 90% resource cap.

The system should use available resources intelligently while preserving desktop responsiveness.

Investigate the impact of each candidate on:

* CPU usage.
* GPU usage.
* VRAM.
* RAM.
* Windows commit charge.
* Pagefile activity.
* GPU temperature and power.
* Inference latency.
* User input responsiveness.

The system must eventually support:

* Pausing background agents.
* Reducing model context when needed.
* Unloading unused models.
* Prioritizing foreground tasks.
* Pausing or deprioritizing AI workloads during VALORANT.
* Preserving sufficient resources for Windows, browser, YouTube, Discord, and user activity.

Do not assume that a model is suitable simply because it achieves a high token-per-second rate.

⸻

11. BENCHMARK PLAN

Design a reproducible benchmark protocol for the shortlisted models.

The protocol must measure:

1. Time to first token.
2. Prompt processing speed.
3. Generation speed.
4. Total response time.
5. Peak VRAM.
6. Peak RAM.
7. CPU usage.
8. GPU utilization.
9. Model loading time.
10. Model unloading time.
11. Long-context degradation.
12. Tool-call accuracy.
13. JSON validity.
14. Coding task success.
15. Russian-language quality.
16. Reasoning quality.
17. Hallucination rate.
18. Recovery from tool errors.
19. Desktop responsiveness.

Specify:

* Exact test prompts.
* Test conditions.
* Number of repetitions.
* How to measure results.
* How to record failures.
* How to compare models fairly.

Use identical prompts and equivalent context settings for competing models.

Separate:

* Model quality.
* Runtime performance.
* Hardware limitations.
* Quantization effects.

Do not invent measured performance numbers.

All performance values in this mission must be explicitly marked as:

* Officially measured.
* Independently measured.
* Estimated.
* Unknown.

⸻

12. SCORING SYSTEM

Propose a weighted scoring system.

Suggested initial weights:

Category	Weight
Reasoning and planning	20%
Coding and debugging	20%
Tool calling and agent behavior	20%
Russian language	15%
Hardware efficiency	15%
Stability and context handling	10%

You may recommend changes to these weights, but explain the reasoning.

Score each candidate from 0 to 10 for each category.

Do not assign fabricated scores when evidence is unavailable.

Use “Not tested” or “Insufficient evidence” where appropriate.

Provide two rankings:

1. Best theoretical capability.
2. Best practical choice for the owner’s actual hardware.

The practical ranking is more important.

⸻

13. FINAL SHORTLIST

Produce a shortlist of 3–5 candidates.

For each candidate provide:

* Why it was selected.
* Main strengths.
* Main weaknesses.
* Expected hardware fit.
* Recommended quantization for a later test.
* Recommended context size for a later test.
* Suitable inference runtime.
* Expected role in JARVIS.
* Main risks.
* What must be verified before approval.

Include at least one conservative option and one higher-capability option, even if the latter requires CPU offloading.

Do not force Qwen3-8B into first place.

Do not reject a larger model solely based on parameter count. Evaluate actual quantized memory requirements and CPU/GPU split.

⸻

14. FINAL RECOMMENDATION

Answer these questions clearly:

1. Which model is the best candidate for the main JARVIS brain?
2. Which model is the best candidate for coding?
3. Is one universal model sufficient initially?
4. Is a separate coding model worth the switching overhead?
5. Which runtime should be considered first?
6. What context size should we target initially?
7. What quantization should be tested first?
8. What are the most serious hardware bottlenecks?
9. What is the safest benchmark sequence?
10. What information is still missing before we can make a final decision?

The final recommendation is NOT permission to install or download anything.

The owner must explicitly approve:

* The selected model.
* The model version.
* The quantization.
* The runtime.
* The installation location.
* The benchmark procedure.

⸻

15. REQUIRED DELIVERABLE

Create:

JARVIS-MISSION-005-MODEL-SELECTION-REPORT.md

The report must contain:

1. Executive summary.
2. Reconfirmed hardware baseline.
3. Model landscape research.
4. Candidate comparison table.
5. Hardware fit analysis.
6. Runtime comparison.
7. Model role strategy.
8. Agent/tool-use comparison.
9. Coding comparison.
10. Russian-language comparison methodology.
11. Dynamic resource compatibility.
12. Reproducible benchmark plan.
13. Weighted scoring methodology.
14. Final shortlist.
15. Preliminary recommendation.
16. Risks and unknowns.
17. Sources and links.
18. Explicit list of actions NOT performed.

For every important technical claim, provide a source or clearly mark it as an estimate.

Do not hide negative findings.

Do not invent benchmarks.

Do not present estimates as actual measurements.

⸻

16. FINAL MISSION STATUS

At the end, explicitly confirm:

* No models were downloaded.
* No software was installed.
* No Windows settings were modified.
* No files were deleted or overwritten.
* The existing Strata model was not modified or stopped.
* No cloud AI inference was used.
* No benchmark was executed.
* Only research, read-only inspection, and report preparation were performed.

MISSION 005 is complete only when the Markdown report is saved and all findings are documented.

Wait for the owner’s approval before any implementation or installation.