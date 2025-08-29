import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";

const rootDiv = document.getElementById("root");
const root = createRoot(rootDiv);

function CreatePortfolio() {
  return (
    <div className="main-div">
      <div className="div-one">
        <img src="./src/assets/img.png" />
        <h3 className="div-one-name-h3">Gastalli Taki Eddine</h3>
        <h3 className="div-one-skill-h3">Mobile Developper</h3>
        <h3 className="div-one-skill-h3">Web Developper</h3>

        <div className="media-div">
          <div className="sub-media-div">
            <img
              src="./src/assets/fb.png"
              onClick={() =>
                window.open(
                  "https://www.facebook.com/Fameandmoneybaby/",
                  "_blank"
                )
              }
            />
          </div>
          <div className="sub-media-div">
            <img
              src="./src/assets/twitter.png"
              onClick={() => window.open("https://x.com/DNews50851", "_blank")}
            />
          </div>
          <div className="sub-media-div">
            <img
              src="./src/assets/insta.png"
              onClick={() =>
                window.open("https://www.instagram.com/", "_blank")
              }
            />
          </div>
          <div className="sub-media-div">
            <img
              src="./src/assets/youtube.png"
              onClick={() =>
                window.open(
                  "https://studio.youtube.com/channel/UCZ3NEo8rccO-3JTxoIyNXeQ/videos",
                  "_blank"
                )
              }
            />
          </div>
          <div className="sub-media-div">
            <img
              src="./src/assets/behance.png"
              onClick={() =>
                window.open("https://www.behance.net/Kajo1991", "_blank")
              }
            />
          </div>
        </div>

        <hr />

        <div className="div-one-info">
          <h4 className="div-one-info-one-h3">Age : </h4>
          <h4 className="div-one-info-two-h3">25</h4>
        </div>

        <div className="div-one-info">
          <h4 className="div-one-info-one-h3">Residence : </h4>
          <h4 className="div-one-info-two-h3">DZ</h4>
        </div>

        <div className="div-one-info">
          <h4 className="div-one-info-one-h3">Freelance : </h4>
          <h4 className="div-one-info-two-h3">Available</h4>
        </div>

        <div className="div-one-info">
          <h4 className="div-one-info-one-h3">Address : </h4>
          <h4 className="div-one-info-two-h3">Tebessa</h4>
        </div>

        <hr />

        <div className="main-languages-div">
          <h4 className="languages-div">Languages</h4>

          <div className="div-one-languages">
            <div className="sub-div-one-languages">
              <h4>English</h4>
              <h4>100%</h4>
            </div>
            <div class="bar">
              <div className="fill" style={{ width: "100%" }}></div>
            </div>
          </div>

          <div className="div-one-languages">
            <div className="sub-div-one-languages">
              <h4>Arabic</h4>
              <h4>100%</h4>
            </div>
            <div class="bar">
              <div className="fill" style={{ width: "100%" }}></div>
            </div>
          </div>

          <div className="div-one-languages">
            <div className="sub-div-one-languages">
              <h4>French</h4>
              <h4>70%</h4>
            </div>
            <div class="bar">
              <div className="fill" style={{ width: "70%" }}></div>
            </div>
          </div>

          <div className="div-one-languages">
            <div className="sub-div-one-languages">
              <h4>Spanish</h4>
              <h4>40%</h4>
            </div>
            <div class="bar">
              <div className="fill" style={{ width: "40%" }}></div>
            </div>
          </div>
        </div>
        <hr />

        <div className="main-languages-div">
          <h4 className="languages-div">Skills</h4>

          <div className="div-one-languages">
            <div className="sub-div-one-languages">
              <h4>Android</h4>
              <h4>80%</h4>
            </div>
            <div class="bar">
              <div className="fill" style={{ width: "80%" }}></div>
            </div>
          </div>

          <div className="div-one-languages">
            <div className="sub-div-one-languages">
              <h4>Flutter</h4>
              <h4>60%</h4>
            </div>
            <div class="bar">
              <div className="fill" style={{ width: "60%" }}></div>
            </div>
          </div>

          <div className="div-one-languages">
            <div className="sub-div-one-languages">
              <h4>Html</h4>
              <h4>80%</h4>
            </div>
            <div class="bar">
              <div className="fill" style={{ width: "80%" }}></div>
            </div>
          </div>

          <div className="div-one-languages">
            <div className="sub-div-one-languages">
              <h4>Javascript</h4>
              <h4>50%</h4>
            </div>
            <div class="bar">
              <div className="fill" style={{ width: "50%" }}></div>
            </div>
          </div>

          <div className="div-one-languages">
            <div className="sub-div-one-languages">
              <h4>React</h4>
              <h4>40%</h4>
            </div>
            <div class="bar">
              <div className="fill" style={{ width: "40%" }}></div>
            </div>
          </div>
        </div>

        <hr />

        <button className="download-cv-btn">Download CV</button>
      </div>

      <div className="div-two">
        <div className="div-two-top-panel">

          <div>
            <h1>I'm Taki Gastalli</h1>
            <div className="front-end-div">
              <h1 className="web-dev-label">Front-end</h1>
              <h1>Developer</h1>
            </div>

            <div className="hire-me-div">
              <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
              <p>
                Integer nec odio. Praesent libero. Sed cursus ante dapibus diam.
              </p>
              <p>Sed nisi. Nulla quis sem at nibh elementum imperdiet.</p>
              <p>
                Duis sagittis ipsum. Praesent mauris. Fusce nec tellus sed
                augue.
              </p>
              <p>
                Semper porta. Mauris massa. Vestibulum lacinia arcu eget nulla.
              </p>
            </div>

            <button className="hire-me-btn">Hire Me</button>
          </div>

          <img src="./src/assets/person.png" />
        </div>

        <div className="div-two-center-panel">
          <h2>My Services</h2>
          <h3>
            Lorem ipsum dolor sit amet, consectetur <br /> adipiscing elit.
            Integer nec odio. Praesent libero. <br /> Sed cursus ante dapibus
            diam.
          </h3>
        </div>

        <div className="div-three-card">
          <div className="sub-div-three-card">
            <img src="./src/assets/kotlin.png" />
            <h2>Kotlin</h2>
            <h4>Mobile Development</h4>
          </div>

          <div className="sub-div-three-card">
            <img src="./src/assets/java.png" />
            <h2>Java</h2>
            <h4>Mobile Development</h4>
          </div>

          <div className="sub-div-three-card">
            <img src="./src/assets/flutter.png" />
            <h2>Dart</h2>
            <h4>Cross-Platform</h4>
          </div>
        </div>

        <div className="div-three-card">
          <div className="sub-div-three-card">
            <img src="./src/assets/html.png" />
            <h2>Html & Css</h2>
            <h4>Web Developement</h4>
          </div>

          <div className="sub-div-three-card">
            <img src="./src/assets/javascript.png" />
            <h2>Javascript</h2>
            <h4>Web Developement</h4>
          </div>

          <div className="sub-div-three-card">
            <img src="./src/assets/react.png" />
            <h2>React</h2>
            <h4>Web Developement</h4>
          </div>
        </div>
      </div>

      <div className="div-three">
        <div className="sub-div-three">
          <div className="div-three">
            <div className="sub-div-three">
              <div className="img-div">
                <img src="./src/assets/contact.png" />
              </div>
              <div className="img-div">
                <img src="./src/assets/about.png" />
              </div>
              <div className="img-div">
                <img src="./src/assets/contact.png" />
              </div>
              <div className="img-div">
                <img src="./src/assets/about.png" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

root.render(<CreatePortfolio />);
