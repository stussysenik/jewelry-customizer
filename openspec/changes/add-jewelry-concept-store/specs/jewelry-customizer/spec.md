## ADDED Requirements

### Requirement: Configuration axes

The system SHALL expose metal, finish, size, engraving and gem accent as closed sets of typed values, held in one immutable configuration object.

#### Scenario: Axis change

- **WHEN** the buyer picks a value on any axis
- **THEN** the configuration updates immutably and every dependent surface reads the new value

#### Scenario: Invalid value

- **WHEN** a value outside the closed set is supplied
- **THEN** the type system rejects it at compile time and no runtime coercion is performed

### Requirement: Visible value on controls

The system SHALL show the current value on each control rather than only its label.

#### Scenario: Control state

- **WHEN** the customizer is visible
- **THEN** each control shows its selected value and the computed price for the configuration

### Requirement: Reversible edits

The system SHALL let the buyer reset a configuration to the piece's factory default.

#### Scenario: Reset

- **WHEN** the buyer activates reset
- **THEN** every axis returns to the piece's default value and the rendered piece returns to its default appearance

#### Scenario: Revert after reset

- **WHEN** the buyer changes an axis after reset
- **THEN** the new value applies normally with no stale state from the previous configuration
