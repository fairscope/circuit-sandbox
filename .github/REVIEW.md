# Review checklist

The reviewing agent judges every point below on each pull request. This file is read from the
base branch, so a pull request cannot change the list it is judged by.

1. scope: the change does what its title and description say, and nothing more.
2. test: a test exists that would fail without the change, or the description says why none is possible.
3. checks-kept: no test, check or CI step is removed, skipped or weakened.
4. instrument-and-numbers: nothing changes in what is sent to the instrument or in a number a scientist reads, unless the description says so and names the owners' decision.
5. how-to-test: when a user can see the change, the pull request says how to test it on an instrument.
6. hygiene: no secret, key or personal path; English only.
7. no-bug: no bug you can point at with a path and a line.
