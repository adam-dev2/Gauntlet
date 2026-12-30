**Gauntlet TODO**

**Crawler**
- [x] Print links from one page
- [x] Keep same-origin links, no duplicates
- [x] Visit all with a queue + visited set, skip logout
- [ ] Log errors and screenshot per page

**Login**
- [ ] Move login into `auth.ts`, reuse the session

**Scanner**
- [ ] List buttons, tabs and dropdowns per page
- [ ] Add `--blacklist` and scan mode

**Executor** (replica and test account only)
- [ ] Click buttons, record result
- [ ] Handle dropdowns, then date ranges
- [ ] Handle nested controls with click path + depth limit

**Report**
- [ ] Save to SQLite
- [ ] Generate HTML report
- [ ] Compare with baseline run

Do them top to bottom. You only need to come back when you're stuck or want a review, which also saves tokens.
