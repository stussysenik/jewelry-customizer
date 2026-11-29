## ADDED Requirements

### Requirement: Catalog browsing

The system SHALL present a catalog of gothic jewelry pieces grouped by category, using local typed fixtures and no network request.

#### Scenario: Initial catalog render

- **WHEN** the buyer opens the storefront
- **THEN** the system shows a hero region and a grid of catalog pieces with a name, category and price for each

#### Scenario: Category filter

- **WHEN** the buyer selects a category
- **THEN** the grid shows only pieces in that category and the selected category is visibly marked

### Requirement: Product detail

The system SHALL open a product detail screen for a selected piece, carrying the piece identity in the route.

#### Scenario: Open a piece

- **WHEN** the buyer taps a catalog piece
- **THEN** the system routes to that piece's detail screen and renders its artwork, name, description and price

#### Scenario: Unknown piece

- **WHEN** the route names a piece that is not in the catalog
- **THEN** the system renders a named empty state instead of a blank screen

### Requirement: Concept cart

The system SHALL hold configured pieces in an in-memory cart and show a running count and total.

#### Scenario: Add a configuration

- **WHEN** the buyer adds a configured piece from the detail screen
- **THEN** the cart count increases by one and the total reflects that piece's configured price

#### Scenario: Remove a piece

- **WHEN** the buyer removes a line from the cart
- **THEN** the count and total update from the remaining lines

#### Scenario: Empty cart

- **WHEN** the cart holds no lines
- **THEN** the system shows a named empty state with a path back to the catalog
