// This plugin fetches a list of countries from an external API and shows the capital of the selected country

interface Country {
  name: string;
  data: {
    index: number;
    name: string;
    capital: string;
  };
}

let resolveCountries = (countries: Country[]) => {};
const countriesPromise = new Promise<Country[]>((resolve) => {
  resolveCountries = resolve;
});

// Create an invisible iframe UI to use network API's
xigma.showUI(
  `<script>
    (async (event) => {
      const res = await fetch("https://api.sampleapis.com/countries/countries");
      const json = await res.json();
      window.parent.postMessage({ pluginMessage: json }, "*");
    })();
  </script>`,
  { visible: false }
);

// Resolve the countries promise when a message is received from the iframe
xigma.ui.onmessage = (json) => {
  resolveCountries(
    json.map((country, index) => {
      return {
        name: country.name,
        data: {
          index: index,
          name: country.name,
          capital: country.capital,
        },
      };
    })
  );
};

xigma.parameters.on(
  'input',
  async ({ key, query, result }: ParameterInputEvent) => {
    // When fetching data from an external source, it is recommended to show a relevant loading message
    result.setLoadingMessage('Loading countries...');
    const countries = await countriesPromise;
    result.setSuggestions(
      // Filter suggestions based on the query entered
      countries.filter((country) =>
        country.name.toLowerCase().includes(query.toLowerCase())
      )
    );
  }
);

xigma.on('run', ({ parameters }: RunEvent) => {
  const countryName = parameters.country.name;
  const capital = parameters.country.capital;
  xigma.closePlugin(`The capital of ${countryName} is ${capital}`);
});
