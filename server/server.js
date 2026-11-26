exports = {
  verifyUser: async function (args) {
    console.log(args);
    try {
      const response = await $request.invokeTemplate("verifyUser", {
        // body: JSON.stringify({ id: args.id, email: args.email }),
      });
      const data = JSON.parse(response.response);
      //   console.log("====================================");
      //   console.log(data);
      //   console.log("====================================");
      if (data.length) {
        renderData(null, { verified: false }); // match your API's spelling
      }
    } catch (error) {
      console.error("Error: verifyUser failed", error);
      renderData(
        { message: "Verification failed", status: error.status },
        null,
      );
    }
  },
};
