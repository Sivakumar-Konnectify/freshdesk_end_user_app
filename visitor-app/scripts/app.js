console.log("script is running...");

let verifyPromise = Promise.resolve(false);

async function verify() {
  try {
    const userData = await client.data.get("user");
    console.log("user data", userData);
    if (!userData.user) {
      document.getElementById("status").textContent =
        "Please log in to raise a ticket.";
      return false;
    }
    const result = await client.request.invoke("verifyUser", {
      id: userData.user.id,
      email: userData.user.email,
    });
    const ok = result.response.verified === true;
    document.getElementById("status").textContent = ok
      ? "Account verified ✓"
      : "Account not verified";
    return ok;
  } catch (error) {
    console.error("Error: verification failed", error);
    document.getElementById("status").textContent =
      "Couldn't verify your account.";
    return false;
  }
}

function onAppActivate() {
  verifyPromise = verify();

  client.events.on(
    "ticket.submit",
    function (event) {
      verifyPromise.then(function (verified) {
        if (verified) {
          event.helper.done();
        } else {
          //   client.interface.trigger("showNotify", {
          //     type: "danger",
          //     message:
          //       "Your account is not verified to raise tickets. Please contact support.",
          //   });
          event.helper.fail(
            "Your account is not verified to raise tickets Please contact support.",
          );
        }
      });
    },
    { intercept: true },
  );
}

document.onreadystatechange = function () {
  if (document.readyState === "interactive") renderApp();

  async function renderApp() {
    try {
      window.client = await app.initialized();
      client.events.on("app.activated", onAppActivate);
    } catch (error) {
      console.error("Error: Failed to initialize the app", error);
    }
  }
};
