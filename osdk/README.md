<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-junkan — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-junkan-v1`
- **Display Name**: Junkan Feedback-Loop Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `junkanSocietalFeedbackLoopToRepositoryAnchor` -> `gov.RepositoryAnchor`, `junkanSocietalFeedbackLoopToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 3 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `CausalLoopFinding` (PK: `findingId`) — An append-only structured finding describing a reinforcing or balancing causal loop detected in societal system-dynamics data.
- `CountryRegionActor` (PK: `actorId`) — A country or region tracked as an actor within the societal feedback-loop model, with demographic and governance context.
- `LeveragePointFinding` (PK: `leverageId`) — An append-only finding identifying a Meadows-style leverage point candidate within a societal system.
- `RegimeShiftEvent` (PK: `shiftId`) — An append-only event recording a detected regime shift or transition in a societal feedback-loop system.
- `SilenJunkanReview` (PK: `reviewId`) — An append-only governance-asymmetry instrument recording who observed, when, and what was found, without broadcasting or actuating.
- `SocietalStockObservation` (PK: `observationId`) — An append-only observation of a societal stock variable (e.g., population, waste accumulation, cultural capital) at a given point in time.
