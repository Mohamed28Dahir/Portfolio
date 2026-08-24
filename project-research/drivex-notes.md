# DriveX Premium Rental — Repository Notes

## Repository source

- Repository: https://github.com/Mohamed28Dahir/DriveX-Premium-Rental

## Verified project purpose

DriveX is a full-stack vehicle-rental marketplace built to connect vehicle owners and clients through a premium booking experience. The project emphasizes vehicle discovery, identity verification, booking security, and administrator fleet oversight.

## Verified user journey

1. Explore a featured fleet.
2. Create an account or sign in.
3. Complete an identity-verification step by providing driving and identity documents before booking.
4. Browse and filter the fleet, view vehicle details, and begin a booking.
5. Complete a three-step checkout that supports card, mobile-money, or showroom-cash payment options.
6. Store bookings and synchronize them into rental history using persistent browser storage.

## Verified administrator features

- Monitor fleet performance and user status through an administration dashboard.
- Add, edit, remove, and update vehicle availability.
- Review verified drivers and support requests.
- Redirect administration users into the secure administrative portal after login and refresh.

## Verified stack and architecture

| Layer | Verified tools and structure |
| --- | --- |
| Frontend | React 18, Vite, Vanilla CSS, useState/useEffect, LocalStorage |
| Backend | PHP 8.x REST API handling cars, users, authentication, and statistics |
| Data | MySQL with a normalized structure for users, vehicles, bookings, and verification data |
| Supporting flows | Car image uploads, document-verification storage, database restoration utilities |

## Verified features

- Identity-verification guard that prevents unverified users from booking.
- Real-time fleet filtering by category and price range without page reloads.
- Role-aware navigation and administration controls.
- Multi-step checkout and rental-history persistence.
- File handling for vehicle images and verification documents.

## Code-built visual brief

Use a refined luxury-rental scene, not a generated image: a dark road and silhouette-style car form, a search/filter card, a verified driver badge, a three-step booking tracker, and an admin fleet-status marker. The visual should convey vehicle discovery → identity verification → checkout → rental record, using charcoal, cream, and restrained amber highlights.
