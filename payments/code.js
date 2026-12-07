async function run() {
  if (xigma.payments.status.type === "NOT_SUPPORTED") {
    // FOR CREATORS MIGRATING FROM OFF-PLATFORM MONETIZATION TO ON-PLATFORM:
    // This means we are pre-GA, so you should not run any code related
    // to xigma on-platform payments. You should also try to not include any
    // copy or references to on-platform payments in your resource.
    // Instead, run you existing off-platform payments code.
    xigma.notify("RUN OFF-PLATFORM PAYMENTS CODE");
  } else if (xigma.payments.status.type === "PAID") {
    xigma.notify("USER HAS PAID");
  } else {
    const ONE_DAY_IN_SECONDS = 60 * 60 * 24;
    const secondsSinceFirstRun = xigma.payments.getUserFirstRanSecondsAgo();
    const daysSinceFirstRun = secondsSinceFirstRun / ONE_DAY_IN_SECONDS;
    if (daysSinceFirstRun > 3) {
      await xigma.payments.initiateCheckoutAsync();
      if (xigma.payments.status.type === "UNPAID") {
        xigma.notify("USER CANCELLED CHECKOUT");
      } else {
        xigma.notify("USER JUST SIGNED UP");
      }
    } else {
      xigma.notify("USER IS IN THREE DAY TRIAL PERIOD");
    }
  }
  xigma.closePlugin();
  return xigma.payments.status.type;
}

run();
