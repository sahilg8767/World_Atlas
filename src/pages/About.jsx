import countryFacts from "../api/countryData.json";
import { Card3D } from "../components/UI/Card3D";
import { AnimatedSection } from "../components/UI/AnimatedPage";

export const About = () => {
  return (
    <section className="section-about container">
      <AnimatedSection>
        <h2 className="container-title">
          Here are the Interesting Facts
          <br />
          we're proud of
        </h2>
      </AnimatedSection>

      <div className="gradient-cards">
        {countryFacts.map((country, index) => {
          const { id, countryName, capital, population, interestingFact } =
            country;
          return (
            <AnimatedSection key={id}>
              <div className="card">
                <Card3D className="h-full">
                  <div className="container-card bg-blue-box h-full">
                    <p className="card-title">{countryName}</p>
                    <p>
                      <span className="card-description">Capital:</span>{" "}
                      {capital}
                    </p>
                    <p>
                      <span className="card-description">Population:</span>{" "}
                      {population?.toLocaleString?.() || population}
                    </p>
                    <p>
                      <span className="card-description">Interesting Fact:</span>{" "}
                      {interestingFact}
                    </p>
                  </div>
                </Card3D>
              </div>
            </AnimatedSection>
          );
        })}
      </div>
    </section>
  );
};