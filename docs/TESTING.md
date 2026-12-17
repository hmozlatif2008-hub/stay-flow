# Manual review checklist

Use this checklist when reviewing the local development site.

## Guest pages

1. Open the home page and check that the room collection loads from the API.
2. Open `/contact`, submit a valid message and check the confirmation state.
3. Register a guest account and sign in.
4. Request a stay with check-out after check-in.
5. Confirm the request appears under **My stays**.

## Staff pages

1. Sign in with `admin@stayflow.test` and the seeded local password.
2. Check the overview, room list and reservation list.
3. Change a reservation status.
4. Open **Guest messages**, review the submitted message and mark it as read.

## Reservation rules

- A room cannot be reserved for dates that overlap a pending, confirmed or checked-in reservation.
- Adjacent stays are allowed when one check-out date is the next check-in date.
- The application records reservation requests; it does not charge a card.
