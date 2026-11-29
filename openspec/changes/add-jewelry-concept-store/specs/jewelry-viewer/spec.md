## ADDED Requirements

### Requirement: Live 3D render

The system SHALL render the configured jewelry piece through an `expo-gl` GL context with Three.js on iOS, Android and web.

#### Scenario: Viewer mounts

- **WHEN** the product detail screen appears
- **THEN** a GL context is created and the piece renders with a visible metal finish under studio lighting

#### Scenario: Configuration changes

- **WHEN** any configuration axis changes
- **THEN** the viewer updates the rendered piece without remounting the screen or losing the current orbit angle

#### Scenario: Viewer unmounts

- **WHEN** the buyer leaves the product detail screen
- **THEN** the renderer, geometry, materials and GL resources are disposed

### Requirement: Orbit interaction

The system SHALL let the buyer rotate the piece by drag on touch and by pointer drag on web.

#### Scenario: Touch drag

- **WHEN** the buyer drags one finger across the viewer
- **THEN** the piece rotates about its vertical axis and continues from that angle after release

#### Scenario: Web pointer drag

- **WHEN** the buyer drags the pointer across the viewer on web
- **THEN** the piece rotates with the same mapping as touch drag

### Requirement: Original geometry

The system SHALL generate all jewelry geometry in code and SHALL NOT bundle a third-party model of a trademarked design.

#### Scenario: Asset audit

- **WHEN** the built project is inspected for model assets
- **THEN** no downloaded `.glb`, `.obj` or `.gltf` jewelry file is present and the cross outline comes from the project's own path definition
