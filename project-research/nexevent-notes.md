# NexEvent EMS — Repository Notes

## Repository source

- Repository: https://github.com/Mohamed28Dahir/NexEvent-EMS

## Verified project purpose

NexEvent is a multi-role event-management platform for coordinating events, participant registration, administrative approval, and status monitoring. It centralizes event curation for administrators and event discovery and registration for users.

## Verified event lifecycle

1. Administrators create and list events with detailed information.
2. Users discover available events and submit registration requests.
3. Registrations enter a pending queue for administrator approval or rejection.
4. Users track Approved, Pending, or Rejected registration status in a personal dashboard.
5. Administrators monitor system health, user growth, and event popularity through metrics and charts.
6. Both roles have dedicated portals for profile and security management.

## Verified technology stack

| Layer | Verified tools |
| --- | --- |
| Server and sessions | PHP 8.x |
| Database | MySQL |
| Responsive UI | Bootstrap 5.3 and custom CSS |
| Visualization | Chart.js |
| Icons | FontAwesome 6 |
| Dependencies | Composer |

## Verified structure

The public repository separates administration, authentication, user portal, configuration, shared assets/components, Composer dependencies, and a core `database.sql` schema.

## Code-built visual brief

Create an elegant event-control visual in code: a dark indigo event board, a calendar tile, a registration-status queue with Pending / Approved / Rejected markers, and a small Chart.js-inspired metric card. It should communicate event creation → registration → review → tracked participation, using indigo, teal, and calm cream accents.

## Attribution note

Do not use the repository’s contributor or mentor credit material as project features or marketing copy. The portfolio case study should discuss only the publicly documented platform behavior, architecture, and technologies.
