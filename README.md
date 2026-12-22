# hw05-delivery

## Rules
- Free delivery if `isMember` is 1true OR `orderTotal >= 50`.
- Otherwise delivery fee is `3 + 0,5 * distanceKm`.

## Output
node delivery.js
order total: 42, distance: 6 km, member: false -> delivery is paid (fee: 6)

## Test cases
1. Member: orderTotal = 20, distanceKm = 5, isMember = true -> free (fee: 0)
2. Large order: orderTotal = 55, distanceKm = 8, isMember = false -> free (fee: 0)
3. Small order far away: orderTotal = 25, distanceKm = 10, isMember = false -> paid (fee: 8)

## Bug and fix
- Type: ReferenceError
- Cause: typo in variable names (` ordertotal` and `sistanseKm` instead of `orderTotal` and `distanceKm`)
- Fix: corrected the variable names and saved the file
