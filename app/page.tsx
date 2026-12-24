/* eslint-disable @next/next/no-img-element */
import { Lato, Newsreader } from "next/font/google";

const sans = Lato({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--sans",
});
const serif = Newsreader({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--serif",
});

const bar = "Home · Favorite · Profile";
const wireframes = [
  [
    "W1: Home",
    "Location · Notification",
    "Search bar",
    "[Restaurant near you]|60",
    "[Healthiest near you]|60",
    "[Cheapest near you]|60",
    bar,
  ],
  [
    "W2: Food detail",
    "← Back",
    "[Food image]|90",
    "Food name · Health label",
    "Carbs · Protein · Calories",
    "Nutrition list|70",
    "Navigation button",
    bar,
  ],
  [
    "W3: Search",
    "Search bar ✕",
    "Recent searches ✕ ✕ ✕|80",
    "[Keyboard]|100",
    bar,
  ],
  [
    "W4: Favorite",
    "Search bar",
    "[Image] Name, price ♡|70",
    "[Image] Name, price ♡|70",
    "[Image] Name, price ♡|70",
    bar,
  ],
  [
    "W5: Map",
    "Search restaurant · Locate",
    "[Map with restaurant pins]|150",
    "Time · Direction · Distance ✕",
    "[Image] Restaurant info|48",
    bar,
  ],
  [
    "W6: Profile",
    "← My profile",
    "[Photo]|60",
    "Full name",
    "Date of birth",
    "Email",
    "Phone number",
    bar,
  ],
];

export default function Home() {
  return (
    <main
      className={`${sans.variable} ${serif.variable}`}
      style={{
        font: "17px/1.6 var(--sans), sans-serif",
        background: "#F4F1E8",
        color: "#1a1a1a",
        overflowWrap: "break-word",
      }}
    >
      <nav
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "24px",
          justifyContent: "center",
          padding: "16px",
          color: "#9A4818",
          fontWeight: 700,
        }}
      >
        <a href="#phase1">Phase 1</a>
        <a href="#ideation">Ideation</a>
        <a href="#prototype">Prototype</a>
      </nav>
      <div id="phase1">
        <section
          style={{
            background: "#F4F1E8",
            color: "#1a1a1a",
            padding: "clamp(40px, 8vw, 72px) clamp(16px, 5vw, 24px)",
          }}
        >
          <div
            style={{
              maxWidth: "1040px",
              margin: "0 auto",
              display: "flex",
              flexDirection: "column",
              gap: "32px",
            }}
          >
            <p style={{ margin: "0", color: "#9A4818" }}>
              HCI Project, A261 SCCVK2013 Group F, Fantastic Four
            </p>
            <h1
              style={{
                margin: "0",
                font: "italic 500 clamp(32px, 8vw, 56px)/1.15 var(--serif), serif",
                maxWidth: "820px",
              }}
            >
              Understanding students’ difficulty making healthier food choices
            </h1>
            <p style={{ margin: "0", maxWidth: "720px" }}>
              Students choose food every day, shaped by time, cost and
              availability. We wanted to understand what makes healthy choices
              hard before assuming any solution.
            </p>
          </div>
        </section>
        <section
          style={{
            background: "#163828",
            color: "#F4F1E8",
            padding: "clamp(40px, 8vw, 72px) clamp(16px, 5vw, 24px)",
          }}
        >
          <div
            style={{
              maxWidth: "1040px",
              margin: "0 auto",
              display: "flex",
              flexDirection: "column",
              gap: "32px",
            }}
          >
            <h2
              style={{
                margin: "0",
                font: "500 clamp(28px, 6vw, 40px)/1.25 var(--serif), serif",
              }}
            >
              Phase 1: Empathize and define
            </h2>
            <p style={{ margin: "0", maxWidth: "720px" }}>
              4 students built LEGO models of real food experiences and shared
              their stories.
            </p>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "8px",
                alignItems: "center",
              }}
            >
              <span
                style={{ border: "1px solid #BD8F52", padding: "8px 12px" }}
              >
                Empathize
              </span>
              <span aria-hidden="true">→</span>
              <span
                style={{ border: "1px solid #BD8F52", padding: "8px 12px" }}
              >
                Define
              </span>
              <span aria-hidden="true">→</span>
              <span
                style={{ border: "1px solid #BD8F52", padding: "8px 12px" }}
              >
                Ideate
              </span>
              <span aria-hidden="true">→</span>
              <span
                style={{ border: "1px solid #BD8F52", padding: "8px 12px" }}
              >
                Prototype
              </span>
              <span aria-hidden="true">→</span>
              <span
                style={{ border: "1px solid #BD8F52", padding: "8px 12px" }}
              >
                Test (next)
              </span>
            </div>
            <div style={{ overflowX: "auto" }}>
              <table
                style={{
                  width: "100%",
                  borderCollapse: "collapse",
                  textAlign: "left",
                }}
              >
                <tbody>
                  <tr>
                    <td
                      style={{
                        borderBottom: "1px solid #BD8F52",
                        padding: "8px 12px 8px 0",
                        verticalAlign: "top",
                        fontWeight: "700",
                      }}
                    >
                      Stage
                    </td>
                    <td
                      style={{
                        borderBottom: "1px solid #BD8F52",
                        padding: "8px 12px 8px 0",
                        verticalAlign: "top",
                        fontWeight: "700",
                      }}
                    >
                      Dates (2026 to 2027)
                    </td>
                    <td
                      style={{
                        borderBottom: "1px solid #BD8F52",
                        padding: "8px 12px 8px 0",
                        verticalAlign: "top",
                        fontWeight: "700",
                      }}
                    >
                      Weeks
                    </td>
                  </tr>
                  <tr>
                    <td
                      style={{
                        borderBottom: "1px solid #BD8F52",
                        padding: "8px 12px 8px 0",
                        verticalAlign: "top",
                        fontWeight: "400",
                      }}
                    >
                      Empathize
                    </td>
                    <td
                      style={{
                        borderBottom: "1px solid #BD8F52",
                        padding: "8px 12px 8px 0",
                        verticalAlign: "top",
                        fontWeight: "400",
                      }}
                    >
                      5 to 18 Oct
                    </td>
                    <td
                      style={{
                        borderBottom: "1px solid #BD8F52",
                        padding: "8px 12px 8px 0",
                        verticalAlign: "top",
                        fontWeight: "400",
                      }}
                    >
                      1 to 2
                    </td>
                  </tr>
                  <tr>
                    <td
                      style={{
                        borderBottom: "1px solid #BD8F52",
                        padding: "8px 12px 8px 0",
                        verticalAlign: "top",
                        fontWeight: "400",
                      }}
                    >
                      Define
                    </td>
                    <td
                      style={{
                        borderBottom: "1px solid #BD8F52",
                        padding: "8px 12px 8px 0",
                        verticalAlign: "top",
                        fontWeight: "400",
                      }}
                    >
                      19 Oct to 1 Nov
                    </td>
                    <td
                      style={{
                        borderBottom: "1px solid #BD8F52",
                        padding: "8px 12px 8px 0",
                        verticalAlign: "top",
                        fontWeight: "400",
                      }}
                    >
                      3 to 4
                    </td>
                  </tr>
                  <tr>
                    <td
                      style={{
                        borderBottom: "1px solid #BD8F52",
                        padding: "8px 12px 8px 0",
                        verticalAlign: "top",
                        fontWeight: "400",
                      }}
                    >
                      Ideate
                    </td>
                    <td
                      style={{
                        borderBottom: "1px solid #BD8F52",
                        padding: "8px 12px 8px 0",
                        verticalAlign: "top",
                        fontWeight: "400",
                      }}
                    >
                      2 to 29 Nov
                    </td>
                    <td
                      style={{
                        borderBottom: "1px solid #BD8F52",
                        padding: "8px 12px 8px 0",
                        verticalAlign: "top",
                        fontWeight: "400",
                      }}
                    >
                      5 to 8
                    </td>
                  </tr>
                  <tr>
                    <td
                      style={{
                        borderBottom: "1px solid #BD8F52",
                        padding: "8px 12px 8px 0",
                        verticalAlign: "top",
                        fontWeight: "400",
                      }}
                    >
                      Prototype
                    </td>
                    <td
                      style={{
                        borderBottom: "1px solid #BD8F52",
                        padding: "8px 12px 8px 0",
                        verticalAlign: "top",
                        fontWeight: "400",
                      }}
                    >
                      30 Nov to 27 Dec
                    </td>
                    <td
                      style={{
                        borderBottom: "1px solid #BD8F52",
                        padding: "8px 12px 8px 0",
                        verticalAlign: "top",
                        fontWeight: "400",
                      }}
                    >
                      9 to 12
                    </td>
                  </tr>
                  <tr>
                    <td
                      style={{
                        borderBottom: "1px solid #BD8F52",
                        padding: "8px 12px 8px 0",
                        verticalAlign: "top",
                        fontWeight: "400",
                      }}
                    >
                      Test
                    </td>
                    <td
                      style={{
                        borderBottom: "1px solid #BD8F52",
                        padding: "8px 12px 8px 0",
                        verticalAlign: "top",
                        fontWeight: "400",
                      }}
                    >
                      28 Dec to 3 Jan
                    </td>
                    <td
                      style={{
                        borderBottom: "1px solid #BD8F52",
                        padding: "8px 12px 8px 0",
                        verticalAlign: "top",
                        fontWeight: "400",
                      }}
                    >
                      13
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p style={{ margin: "0", maxWidth: "720px" }}>
              Duration: 13 weeks. Team: 4 members.
            </p>
            <h3
              style={{
                margin: "0",
                font: "italic 500 26px var(--serif), serif",
              }}
            >
              Discovery process
            </h3>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "8px",
                alignItems: "center",
              }}
            >
              <span
                style={{ border: "1px solid #BD8F52", padding: "8px 12px" }}
              >
                Build
              </span>
              <span aria-hidden="true">→</span>
              <span
                style={{ border: "1px solid #BD8F52", padding: "8px 12px" }}
              >
                Share
              </span>
              <span aria-hidden="true">→</span>
              <span
                style={{ border: "1px solid #BD8F52", padding: "8px 12px" }}
              >
                Probe
              </span>
              <span aria-hidden="true">→</span>
              <span
                style={{ border: "1px solid #BD8F52", padding: "8px 12px" }}
              >
                Capture
              </span>
              <span aria-hidden="true">→</span>
              <span
                style={{ border: "1px solid #BD8F52", padding: "8px 12px" }}
              >
                Compare
              </span>
              <span aria-hidden="true">→</span>
              <span
                style={{ border: "1px solid #BD8F52", padding: "8px 12px" }}
              >
                Cluster
              </span>
              <span aria-hidden="true">→</span>
              <span
                style={{ border: "1px solid #BD8F52", padding: "8px 12px" }}
              >
                Define
              </span>
              <span aria-hidden="true">→</span>
              <span
                style={{ border: "1px solid #BD8F52", padding: "8px 12px" }}
              >
                HMW
              </span>
              <span aria-hidden="true">→</span>
              <span
                style={{ border: "1px solid #BD8F52", padding: "8px 12px" }}
              >
                Vote
              </span>
            </div>
            <p style={{ margin: "0", maxWidth: "720px" }}>
              Rule: no solution before discovery.
            </p>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "24px",
                alignItems: "flex-start",
              }}
            >
              <figure style={{ margin: "0", width: "100%", maxWidth: "500px" }}>
                <img
                  src="/images/workshop.png"
                  alt="LEGO discovery workshop"
                  style={{ width: "100%" }}
                />
                <figcaption style={{ fontSize: "14px" }}>
                  LEGO discovery workshop
                </figcaption>
              </figure>
              <figure style={{ margin: "0", width: "100%", maxWidth: "400px" }}>
                <img
                  src="/images/affinity.png"
                  alt="Affinity clustering"
                  style={{ width: "100%" }}
                />
                <figcaption style={{ fontSize: "14px" }}>
                  Affinity clustering
                </figcaption>
              </figure>
            </div>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "24px",
                alignItems: "flex-start",
              }}
            >
              <figure style={{ margin: "0", width: "100%", maxWidth: "320px" }}>
                <img
                  src="/images/p34.png"
                  alt="Participants sharing their models"
                  style={{ width: "100%" }}
                />
                <figcaption style={{ fontSize: "14px" }}>
                  Participants sharing their models
                </figcaption>
              </figure>
              <figure style={{ margin: "0", width: "100%", maxWidth: "340px" }}>
                <img
                  src="/images/lego1.png"
                  alt="LEGO model 1"
                  style={{ width: "100%" }}
                />
                <figcaption style={{ fontSize: "14px" }}>
                  LEGO model 1
                </figcaption>
              </figure>
              <figure style={{ margin: "0", width: "100%", maxWidth: "340px" }}>
                <img
                  src="/images/lego2.png"
                  alt="LEGO model 2"
                  style={{ width: "100%" }}
                />
                <figcaption style={{ fontSize: "14px" }}>
                  LEGO model 2
                </figcaption>
              </figure>
            </div>
            <div style={{ overflowX: "auto" }}>
              <table
                style={{
                  width: "100%",
                  borderCollapse: "collapse",
                  textAlign: "left",
                }}
              >
                <tbody>
                  <tr>
                    <td
                      style={{
                        borderBottom: "1px solid #BD8F52",
                        padding: "8px 12px 8px 0",
                        verticalAlign: "top",
                        fontWeight: "700",
                      }}
                    >
                      Participant
                    </td>
                    <td
                      style={{
                        borderBottom: "1px solid #BD8F52",
                        padding: "8px 12px 8px 0",
                        verticalAlign: "top",
                        fontWeight: "700",
                      }}
                    >
                      Story and behaviour
                    </td>
                  </tr>
                  <tr>
                    <td
                      style={{
                        borderBottom: "1px solid #BD8F52",
                        padding: "8px 12px 8px 0",
                        verticalAlign: "top",
                        fontWeight: "400",
                      }}
                    >
                      P01
                    </td>
                    <td
                      style={{
                        borderBottom: "1px solid #BD8F52",
                        padding: "8px 12px 8px 0",
                        verticalAlign: "top",
                        fontWeight: "400",
                      }}
                    >
                      Wants to eat more healthily and raised student health as
                      an issue.
                    </td>
                  </tr>
                  <tr>
                    <td
                      style={{
                        borderBottom: "1px solid #BD8F52",
                        padding: "8px 12px 8px 0",
                        verticalAlign: "top",
                        fontWeight: "400",
                      }}
                    >
                      P02
                    </td>
                    <td
                      style={{
                        borderBottom: "1px solid #BD8F52",
                        padding: "8px 12px 8px 0",
                        verticalAlign: "top",
                        fontWeight: "400",
                      }}
                    >
                      Struggles to find healthy food in the cafeteria, which
                      limits daily meals.
                    </td>
                  </tr>
                  <tr>
                    <td
                      style={{
                        borderBottom: "1px solid #BD8F52",
                        padding: "8px 12px 8px 0",
                        verticalAlign: "top",
                        fontWeight: "400",
                      }}
                    >
                      P03
                    </td>
                    <td
                      style={{
                        borderBottom: "1px solid #BD8F52",
                        padding: "8px 12px 8px 0",
                        verticalAlign: "top",
                        fontWeight: "400",
                      }}
                    >
                      Takes a part-time job to afford healthier food, so cost is
                      a barrier.
                    </td>
                  </tr>
                  <tr>
                    <td
                      style={{
                        borderBottom: "1px solid #BD8F52",
                        padding: "8px 12px 8px 0",
                        verticalAlign: "top",
                        fontWeight: "400",
                      }}
                    >
                      P04
                    </td>
                    <td
                      style={{
                        borderBottom: "1px solid #BD8F52",
                        padding: "8px 12px 8px 0",
                        verticalAlign: "top",
                        fontWeight: "400",
                      }}
                    >
                      Cycles to save money for costly diet food and aims for a
                      healthier lifestyle.
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p style={{ margin: "0", maxWidth: "720px" }}>
              Why these participants: students who make their own daily food
              choices and can describe real barriers.
            </p>
            <h3
              style={{
                margin: "0",
                font: "italic 500 26px var(--serif), serif",
              }}
            >
              From evidence to understanding
            </h3>
            <div style={{ overflowX: "auto" }}>
              <table
                style={{
                  width: "100%",
                  borderCollapse: "collapse",
                  textAlign: "left",
                }}
              >
                <tbody>
                  <tr>
                    <td
                      style={{
                        borderBottom: "1px solid #BD8F52",
                        padding: "8px 12px 8px 0",
                        verticalAlign: "top",
                        fontWeight: "700",
                      }}
                    ></td>
                    <td
                      style={{
                        borderBottom: "1px solid #BD8F52",
                        padding: "8px 12px 8px 0",
                        verticalAlign: "top",
                        fontWeight: "700",
                      }}
                    >
                      Behaviour
                    </td>
                    <td
                      style={{
                        borderBottom: "1px solid #BD8F52",
                        padding: "8px 12px 8px 0",
                        verticalAlign: "top",
                        fontWeight: "700",
                      }}
                    >
                      Goal
                    </td>
                    <td
                      style={{
                        borderBottom: "1px solid #BD8F52",
                        padding: "8px 12px 8px 0",
                        verticalAlign: "top",
                        fontWeight: "700",
                      }}
                    >
                      Motivation
                    </td>
                  </tr>
                  <tr>
                    <td
                      style={{
                        borderBottom: "1px solid #BD8F52",
                        padding: "8px 12px 8px 0",
                        verticalAlign: "top",
                        fontWeight: "400",
                      }}
                    >
                      P01
                    </td>
                    <td
                      style={{
                        borderBottom: "1px solid #BD8F52",
                        padding: "8px 12px 8px 0",
                        verticalAlign: "top",
                        fontWeight: "400",
                      }}
                    >
                      Raises health concerns
                    </td>
                    <td
                      style={{
                        borderBottom: "1px solid #BD8F52",
                        padding: "8px 12px 8px 0",
                        verticalAlign: "top",
                        fontWeight: "400",
                      }}
                    >
                      Eat more healthily
                    </td>
                    <td
                      style={{
                        borderBottom: "1px solid #BD8F52",
                        padding: "8px 12px 8px 0",
                        verticalAlign: "top",
                        fontWeight: "400",
                      }}
                    >
                      Improve student health
                    </td>
                  </tr>
                  <tr>
                    <td
                      style={{
                        borderBottom: "1px solid #BD8F52",
                        padding: "8px 12px 8px 0",
                        verticalAlign: "top",
                        fontWeight: "400",
                      }}
                    >
                      P02
                    </td>
                    <td
                      style={{
                        borderBottom: "1px solid #BD8F52",
                        padding: "8px 12px 8px 0",
                        verticalAlign: "top",
                        fontWeight: "400",
                      }}
                    >
                      Finds few healthy options
                    </td>
                    <td
                      style={{
                        borderBottom: "1px solid #BD8F52",
                        padding: "8px 12px 8px 0",
                        verticalAlign: "top",
                        fontWeight: "400",
                      }}
                    >
                      Eat well at the cafeteria
                    </td>
                    <td
                      style={{
                        borderBottom: "1px solid #BD8F52",
                        padding: "8px 12px 8px 0",
                        verticalAlign: "top",
                        fontWeight: "400",
                      }}
                    >
                      Convenient meals
                    </td>
                  </tr>
                  <tr>
                    <td
                      style={{
                        borderBottom: "1px solid #BD8F52",
                        padding: "8px 12px 8px 0",
                        verticalAlign: "top",
                        fontWeight: "400",
                      }}
                    >
                      P03
                    </td>
                    <td
                      style={{
                        borderBottom: "1px solid #BD8F52",
                        padding: "8px 12px 8px 0",
                        verticalAlign: "top",
                        fontWeight: "400",
                      }}
                    >
                      Searches without direction
                    </td>
                    <td
                      style={{
                        borderBottom: "1px solid #BD8F52",
                        padding: "8px 12px 8px 0",
                        verticalAlign: "top",
                        fontWeight: "400",
                      }}
                    >
                      Find healthy food
                    </td>
                    <td
                      style={{
                        borderBottom: "1px solid #BD8F52",
                        padding: "8px 12px 8px 0",
                        verticalAlign: "top",
                        fontWeight: "400",
                      }}
                    >
                      Eat healthier
                    </td>
                  </tr>
                  <tr>
                    <td
                      style={{
                        borderBottom: "1px solid #BD8F52",
                        padding: "8px 12px 8px 0",
                        verticalAlign: "top",
                        fontWeight: "400",
                      }}
                    >
                      P04
                    </td>
                    <td
                      style={{
                        borderBottom: "1px solid #BD8F52",
                        padding: "8px 12px 8px 0",
                        verticalAlign: "top",
                        fontWeight: "400",
                      }}
                    >
                      Unsure when choosing
                    </td>
                    <td
                      style={{
                        borderBottom: "1px solid #BD8F52",
                        padding: "8px 12px 8px 0",
                        verticalAlign: "top",
                        fontWeight: "400",
                      }}
                    >
                      Choose healthy food
                    </td>
                    <td
                      style={{
                        borderBottom: "1px solid #BD8F52",
                        padding: "8px 12px 8px 0",
                        verticalAlign: "top",
                        fontWeight: "400",
                      }}
                    >
                      Healthier lifestyle
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div style={{ overflowX: "auto" }}>
              <table
                style={{
                  width: "100%",
                  borderCollapse: "collapse",
                  textAlign: "left",
                }}
              >
                <tbody>
                  <tr>
                    <td
                      style={{
                        borderBottom: "1px solid #BD8F52",
                        padding: "8px 12px 8px 0",
                        verticalAlign: "top",
                        fontWeight: "700",
                      }}
                    >
                      Participant
                    </td>
                    <td
                      style={{
                        borderBottom: "1px solid #BD8F52",
                        padding: "8px 12px 8px 0",
                        verticalAlign: "top",
                        fontWeight: "700",
                      }}
                    >
                      What we heard
                    </td>
                    <td
                      style={{
                        borderBottom: "1px solid #BD8F52",
                        padding: "8px 12px 8px 0",
                        verticalAlign: "top",
                        fontWeight: "700",
                      }}
                    >
                      Need
                    </td>
                    <td
                      style={{
                        borderBottom: "1px solid #BD8F52",
                        padding: "8px 12px 8px 0",
                        verticalAlign: "top",
                        fontWeight: "700",
                      }}
                    >
                      Feeling
                    </td>
                  </tr>
                  <tr>
                    <td
                      style={{
                        borderBottom: "1px solid #BD8F52",
                        padding: "8px 12px 8px 0",
                        verticalAlign: "top",
                        fontWeight: "400",
                      }}
                    >
                      P01
                    </td>
                    <td
                      style={{
                        borderBottom: "1px solid #BD8F52",
                        padding: "8px 12px 8px 0",
                        verticalAlign: "top",
                        fontWeight: "400",
                      }}
                    >
                      Wants to eat healthier
                    </td>
                    <td
                      style={{
                        borderBottom: "1px solid #BD8F52",
                        padding: "8px 12px 8px 0",
                        verticalAlign: "top",
                        fontWeight: "400",
                      }}
                    >
                      Support for healthier eating
                    </td>
                    <td
                      style={{
                        borderBottom: "1px solid #BD8F52",
                        padding: "8px 12px 8px 0",
                        verticalAlign: "top",
                        fontWeight: "400",
                      }}
                    >
                      Concerned
                    </td>
                  </tr>
                  <tr>
                    <td
                      style={{
                        borderBottom: "1px solid #BD8F52",
                        padding: "8px 12px 8px 0",
                        verticalAlign: "top",
                        fontWeight: "400",
                      }}
                    >
                      P02
                    </td>
                    <td
                      style={{
                        borderBottom: "1px solid #BD8F52",
                        padding: "8px 12px 8px 0",
                        verticalAlign: "top",
                        fontWeight: "400",
                      }}
                    >
                      Struggles to get healthy food in the cafeteria
                    </td>
                    <td
                      style={{
                        borderBottom: "1px solid #BD8F52",
                        padding: "8px 12px 8px 0",
                        verticalAlign: "top",
                        fontWeight: "400",
                      }}
                    >
                      Accessible options
                    </td>
                    <td
                      style={{
                        borderBottom: "1px solid #BD8F52",
                        padding: "8px 12px 8px 0",
                        verticalAlign: "top",
                        fontWeight: "400",
                      }}
                    >
                      Frustrated
                    </td>
                  </tr>
                  <tr>
                    <td
                      style={{
                        borderBottom: "1px solid #BD8F52",
                        padding: "8px 12px 8px 0",
                        verticalAlign: "top",
                        fontWeight: "400",
                      }}
                    >
                      P03
                    </td>
                    <td
                      style={{
                        borderBottom: "1px solid #BD8F52",
                        padding: "8px 12px 8px 0",
                        verticalAlign: "top",
                        fontWeight: "400",
                      }}
                    >
                      Confused about where to get healthy food
                    </td>
                    <td
                      style={{
                        borderBottom: "1px solid #BD8F52",
                        padding: "8px 12px 8px 0",
                        verticalAlign: "top",
                        fontWeight: "400",
                      }}
                    >
                      Clear information on places
                    </td>
                    <td
                      style={{
                        borderBottom: "1px solid #BD8F52",
                        padding: "8px 12px 8px 0",
                        verticalAlign: "top",
                        fontWeight: "400",
                      }}
                    >
                      Confused
                    </td>
                  </tr>
                  <tr>
                    <td
                      style={{
                        borderBottom: "1px solid #BD8F52",
                        padding: "8px 12px 8px 0",
                        verticalAlign: "top",
                        fontWeight: "400",
                      }}
                    >
                      P04
                    </td>
                    <td
                      style={{
                        borderBottom: "1px solid #BD8F52",
                        padding: "8px 12px 8px 0",
                        verticalAlign: "top",
                        fontWeight: "400",
                      }}
                    >
                      Does not know which food is healthy
                    </td>
                    <td
                      style={{
                        borderBottom: "1px solid #BD8F52",
                        padding: "8px 12px 8px 0",
                        verticalAlign: "top",
                        fontWeight: "400",
                      }}
                    >
                      Clear guidance
                    </td>
                    <td
                      style={{
                        borderBottom: "1px solid #BD8F52",
                        padding: "8px 12px 8px 0",
                        verticalAlign: "top",
                        fontWeight: "400",
                      }}
                    >
                      Uncertain
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <h3
              style={{
                margin: "0",
                font: "italic 500 26px var(--serif), serif",
              }}
            >
              Patterns
            </h3>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "32px" }}>
              <div
                style={{
                  flex: "1 1 min(260px, 100%)",
                  borderTop: "2px solid #BD8F52",
                  paddingTop: "16px",
                }}
              >
                <h3
                  style={{
                    margin: "0 0 8px",
                    font: "italic 500 24px var(--serif), serif",
                  }}
                >
                  Goals
                </h3>
                <p style={{ margin: "0" }}>Students want to eat healthier.</p>
              </div>
              <div
                style={{
                  flex: "1 1 min(260px, 100%)",
                  borderTop: "2px solid #BD8F52",
                  paddingTop: "16px",
                }}
              >
                <h3
                  style={{
                    margin: "0 0 8px",
                    font: "italic 500 24px var(--serif), serif",
                  }}
                >
                  Limited options
                </h3>
                <p style={{ margin: "0" }}>
                  Few healthy choices, lots of junk food.
                </p>
              </div>
              <div
                style={{
                  flex: "1 1 min(260px, 100%)",
                  borderTop: "2px solid #BD8F52",
                  paddingTop: "16px",
                }}
              >
                <h3
                  style={{
                    margin: "0 0 8px",
                    font: "italic 500 24px var(--serif), serif",
                  }}
                >
                  Lack of knowledge
                </h3>
                <p style={{ margin: "0" }}>
                  Unsure where to go or what is healthy.
                </p>
              </div>
            </div>
            <h3
              style={{
                margin: "0",
                font: "italic 500 26px var(--serif), serif",
              }}
            >
              How might we
            </h3>
            <div style={{ overflowX: "auto" }}>
              <table
                style={{
                  width: "100%",
                  borderCollapse: "collapse",
                  textAlign: "left",
                }}
              >
                <tbody>
                  <tr>
                    <td
                      style={{
                        borderBottom: "1px solid #BD8F52",
                        padding: "8px 12px 8px 0",
                        verticalAlign: "top",
                        fontWeight: "700",
                      }}
                    >
                      Statement
                    </td>
                    <td
                      style={{
                        borderBottom: "1px solid #BD8F52",
                        padding: "8px 12px 8px 0",
                        verticalAlign: "top",
                        fontWeight: "700",
                      }}
                    >
                      Votes
                    </td>
                  </tr>
                  <tr>
                    <td
                      style={{
                        borderBottom: "1px solid #BD8F52",
                        padding: "8px 12px 8px 0",
                        verticalAlign: "top",
                        fontWeight: "400",
                      }}
                    >
                      Help students know where to find healthy food so that they
                      can eat healthier?
                    </td>
                    <td
                      style={{
                        borderBottom: "1px solid #BD8F52",
                        padding: "8px 12px 8px 0",
                        verticalAlign: "top",
                        fontWeight: "400",
                      }}
                    >
                      3
                    </td>
                  </tr>
                  <tr>
                    <td
                      style={{
                        borderBottom: "1px solid #BD8F52",
                        padding: "8px 12px 8px 0",
                        verticalAlign: "top",
                        fontWeight: "400",
                      }}
                    >
                      Help students identify which food is healthy?
                    </td>
                    <td
                      style={{
                        borderBottom: "1px solid #BD8F52",
                        padding: "8px 12px 8px 0",
                        verticalAlign: "top",
                        fontWeight: "400",
                      }}
                    >
                      1
                    </td>
                  </tr>
                  <tr>
                    <td
                      style={{
                        borderBottom: "1px solid #BD8F52",
                        padding: "8px 12px 8px 0",
                        verticalAlign: "top",
                        fontWeight: "400",
                      }}
                    >
                      Help students afford healthier food?
                    </td>
                    <td
                      style={{
                        borderBottom: "1px solid #BD8F52",
                        padding: "8px 12px 8px 0",
                        verticalAlign: "top",
                        fontWeight: "400",
                      }}
                    >
                      0
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "24px",
                alignItems: "flex-start",
              }}
            >
              <figure style={{ margin: "0", width: "100%", maxWidth: "300px" }}>
                <img
                  src="/images/vote.png"
                  alt="Team vote"
                  style={{ width: "100%" }}
                />
                <figcaption style={{ fontSize: "14px" }}>Team vote</figcaption>
              </figure>
            </div>
            <h3
              style={{
                margin: "0",
                font: "italic 500 26px var(--serif), serif",
              }}
            >
              Why this HMW
            </h3>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "8px",
                alignItems: "center",
              }}
            >
              <span
                style={{ border: "1px solid #BD8F52", padding: "8px 12px" }}
              >
                Evidence: unsure where or what
              </span>
              <span aria-hidden="true">→</span>
              <span
                style={{ border: "1px solid #BD8F52", padding: "8px 12px" }}
              >
                Need: clear information
              </span>
              <span aria-hidden="true">→</span>
              <span
                style={{ border: "1px solid #BD8F52", padding: "8px 12px" }}
              >
                Insight: options limited and unclear
              </span>
              <span aria-hidden="true">→</span>
              <span
                style={{ border: "1px solid #BD8F52", padding: "8px 12px" }}
              >
                Opportunity: help find food
              </span>
            </div>
          </div>
        </section>
      </div>
      <div id="ideation">
        <section
          style={{
            background: "#F4F1E8",
            color: "#1a1a1a",
            padding: "clamp(40px, 8vw, 72px) clamp(16px, 5vw, 24px)",
          }}
        >
          <div
            style={{
              maxWidth: "1040px",
              margin: "0 auto",
              display: "flex",
              flexDirection: "column",
              gap: "32px",
            }}
          >
            <h2
              style={{
                margin: "0",
                font: "500 clamp(28px, 6vw, 40px)/1.25 var(--serif), serif",
              }}
            >
              Phase 2: Ideate and select
            </h2>
            <h3
              style={{
                margin: "0",
                font: "italic 500 26px var(--serif), serif",
              }}
            >
              LEGO ideas
            </h3>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "32px" }}>
              <div
                style={{
                  flex: "1 1 min(260px, 100%)",
                  borderTop: "2px solid #BD8F52",
                  paddingTop: "16px",
                }}
              >
                <h3
                  style={{
                    margin: "0 0 8px",
                    font: "italic 500 24px var(--serif), serif",
                  }}
                >
                  Reviews
                </h3>
                <p style={{ margin: "0" }}>Share samples and reviews.</p>
              </div>
              <div
                style={{
                  flex: "1 1 min(260px, 100%)",
                  borderTop: "2px solid #BD8F52",
                  paddingTop: "16px",
                }}
              >
                <h3
                  style={{
                    margin: "0 0 8px",
                    font: "italic 500 24px var(--serif), serif",
                  }}
                >
                  Information
                </h3>
                <p style={{ margin: "0" }}>An open food information centre.</p>
              </div>
              <div
                style={{
                  flex: "1 1 min(260px, 100%)",
                  borderTop: "2px solid #BD8F52",
                  paddingTop: "16px",
                }}
              >
                <h3
                  style={{
                    margin: "0 0 8px",
                    font: "italic 500 24px var(--serif), serif",
                  }}
                >
                  Navigation
                </h3>
                <p style={{ margin: "0" }}>Guide students to the place.</p>
              </div>
              <div
                style={{
                  flex: "1 1 min(260px, 100%)",
                  borderTop: "2px solid #BD8F52",
                  paddingTop: "16px",
                }}
              >
                <h3
                  style={{
                    margin: "0 0 8px",
                    font: "italic 500 24px var(--serif), serif",
                  }}
                >
                  Budgeting
                </h3>
                <p style={{ margin: "0" }}>Manage the food budget.</p>
              </div>
            </div>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "24px",
                alignItems: "flex-start",
              }}
            >
              <figure style={{ margin: "0", width: "100%", maxWidth: "460px" }}>
                <img
                  src="/images/lego.png"
                  alt="Solution models"
                  style={{ width: "100%" }}
                />
                <figcaption style={{ fontSize: "14px" }}>
                  Solution models
                </figcaption>
              </figure>
              <figure style={{ margin: "0", width: "100%", maxWidth: "320px" }}>
                <img
                  src="/images/notes.png"
                  alt="Concept notes"
                  style={{ width: "100%" }}
                />
                <figcaption style={{ fontSize: "14px" }}>
                  Concept notes
                </figcaption>
              </figure>
            </div>
            <div style={{ overflowX: "auto" }}>
              <table
                style={{
                  width: "100%",
                  borderCollapse: "collapse",
                  textAlign: "left",
                }}
              >
                <tbody>
                  <tr>
                    <td
                      style={{
                        borderBottom: "1px solid #BD8F52",
                        padding: "8px 12px 8px 0",
                        verticalAlign: "top",
                        fontWeight: "700",
                      }}
                    >
                      Idea
                    </td>
                    <td
                      style={{
                        borderBottom: "1px solid #BD8F52",
                        padding: "8px 12px 8px 0",
                        verticalAlign: "top",
                        fontWeight: "700",
                      }}
                    >
                      How it works
                    </td>
                    <td
                      style={{
                        borderBottom: "1px solid #BD8F52",
                        padding: "8px 12px 8px 0",
                        verticalAlign: "top",
                        fontWeight: "700",
                      }}
                    >
                      Need
                    </td>
                  </tr>
                  <tr>
                    <td
                      style={{
                        borderBottom: "1px solid #BD8F52",
                        padding: "8px 12px 8px 0",
                        verticalAlign: "top",
                        fontWeight: "400",
                      }}
                    >
                      Reviews
                    </td>
                    <td
                      style={{
                        borderBottom: "1px solid #BD8F52",
                        padding: "8px 12px 8px 0",
                        verticalAlign: "top",
                        fontWeight: "400",
                      }}
                    >
                      Students share food they tried
                    </td>
                    <td
                      style={{
                        borderBottom: "1px solid #BD8F52",
                        padding: "8px 12px 8px 0",
                        verticalAlign: "top",
                        fontWeight: "400",
                      }}
                    >
                      Food information
                    </td>
                  </tr>
                  <tr>
                    <td
                      style={{
                        borderBottom: "1px solid #BD8F52",
                        padding: "8px 12px 8px 0",
                        verticalAlign: "top",
                        fontWeight: "400",
                      }}
                    >
                      Information
                    </td>
                    <td
                      style={{
                        borderBottom: "1px solid #BD8F52",
                        padding: "8px 12px 8px 0",
                        verticalAlign: "top",
                        fontWeight: "400",
                      }}
                    >
                      Open information centre
                    </td>
                    <td
                      style={{
                        borderBottom: "1px solid #BD8F52",
                        padding: "8px 12px 8px 0",
                        verticalAlign: "top",
                        fontWeight: "400",
                      }}
                    >
                      Food information
                    </td>
                  </tr>
                  <tr>
                    <td
                      style={{
                        borderBottom: "1px solid #BD8F52",
                        padding: "8px 12px 8px 0",
                        verticalAlign: "top",
                        fontWeight: "400",
                      }}
                    >
                      Navigation
                    </td>
                    <td
                      style={{
                        borderBottom: "1px solid #BD8F52",
                        padding: "8px 12px 8px 0",
                        verticalAlign: "top",
                        fontWeight: "400",
                      }}
                    >
                      Shows where to go
                    </td>
                    <td
                      style={{
                        borderBottom: "1px solid #BD8F52",
                        padding: "8px 12px 8px 0",
                        verticalAlign: "top",
                        fontWeight: "400",
                      }}
                    >
                      Saving time
                    </td>
                  </tr>
                  <tr>
                    <td
                      style={{
                        borderBottom: "1px solid #BD8F52",
                        padding: "8px 12px 8px 0",
                        verticalAlign: "top",
                        fontWeight: "400",
                      }}
                    >
                      Budgeting
                    </td>
                    <td
                      style={{
                        borderBottom: "1px solid #BD8F52",
                        padding: "8px 12px 8px 0",
                        verticalAlign: "top",
                        fontWeight: "400",
                      }}
                    >
                      Manages food budget
                    </td>
                    <td
                      style={{
                        borderBottom: "1px solid #BD8F52",
                        padding: "8px 12px 8px 0",
                        verticalAlign: "top",
                        fontWeight: "400",
                      }}
                    >
                      Saving money
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p style={{ margin: "0", maxWidth: "720px" }}>
              Common: food information. Complementary: learn about food, then
              get guided there. Difference: peer sharing versus guidance. We
              merged them into Navigation and Information.
            </p>
            <h3
              style={{
                margin: "0",
                font: "italic 500 26px var(--serif), serif",
              }}
            >
              Crazy 8s and AI refinement
            </h3>
            <p style={{ margin: "0", maxWidth: "720px" }}>
              The top voted sketches were a restaurant list and a food detail
              screen. AI suggested ratings, price, travel time and a navigation
              button.
            </p>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "24px",
                alignItems: "flex-start",
              }}
            >
              <figure
                style={{ margin: "0", width: "min(180px, calc(50% - 12px))" }}
              >
                <img
                  src="/images/c_list.png"
                  alt="Restaurant list"
                  style={{ width: "100%" }}
                />
                <figcaption style={{ fontSize: "14px" }}>
                  Restaurant list
                </figcaption>
              </figure>
              <figure
                style={{ margin: "0", width: "min(180px, calc(50% - 12px))" }}
              >
                <img
                  src="/images/c_search.png"
                  alt="Search"
                  style={{ width: "100%" }}
                />
                <figcaption style={{ fontSize: "14px" }}>Search</figcaption>
              </figure>
              <figure
                style={{ margin: "0", width: "min(180px, calc(50% - 12px))" }}
              >
                <img
                  src="/images/c_home.png"
                  alt="Home cards (selected)"
                  style={{ width: "100%" }}
                />
                <figcaption style={{ fontSize: "14px" }}>
                  Home cards (selected)
                </figcaption>
              </figure>
              <figure
                style={{ margin: "0", width: "min(180px, calc(50% - 12px))" }}
              >
                <img
                  src="/images/c_filter.png"
                  alt="Filters"
                  style={{ width: "100%" }}
                />
                <figcaption style={{ fontSize: "14px" }}>Filters</figcaption>
              </figure>
              <figure
                style={{ margin: "0", width: "min(180px, calc(50% - 12px))" }}
              >
                <img
                  src="/images/c_detail.png"
                  alt="Food detail (selected)"
                  style={{ width: "100%" }}
                />
                <figcaption style={{ fontSize: "14px" }}>
                  Food detail (selected)
                </figcaption>
              </figure>
              <figure
                style={{ margin: "0", width: "min(180px, calc(50% - 12px))" }}
              >
                <img
                  src="/images/c_nav.png"
                  alt="Navigation"
                  style={{ width: "100%" }}
                />
                <figcaption style={{ fontSize: "14px" }}>Navigation</figcaption>
              </figure>
              <figure
                style={{ margin: "0", width: "min(180px, calc(50% - 12px))" }}
              >
                <img
                  src="/images/c_profile.png"
                  alt="Profile"
                  style={{ width: "100%" }}
                />
                <figcaption style={{ fontSize: "14px" }}>Profile</figcaption>
              </figure>
            </div>
            <h3
              style={{
                margin: "0",
                font: "italic 500 26px var(--serif), serif",
              }}
            >
              Original sketches and AI-refined versions
            </h3>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "32px" }}>
              <div style={{ flex: "1 1 min(440px, 100%)", minWidth: 0 }}>
                <p style={{ margin: "0 0 8px", fontWeight: "700" }}>Home</p>
                <div
                  style={{
                    display: "flex",
                    gap: "16px",
                    alignItems: "flex-start",
                  }}
                >
                  <figure
                    style={{
                      margin: "0",
                      flex: "1 1 0",
                      minWidth: 0,
                      maxWidth: "200px",
                    }}
                  >
                    <img
                      src="/images/c_home.png"
                      alt="Original Home sketch"
                      style={{ width: "100%" }}
                    />
                    <figcaption style={{ fontSize: "13px" }}>
                      Original sketch
                    </figcaption>
                  </figure>
                  <figure
                    style={{
                      margin: "0",
                      flex: "1 1 0",
                      minWidth: 0,
                      maxWidth: "200px",
                    }}
                  >
                    <div
                      style={{
                        border: "2px solid #163828",
                        borderRadius: "20px",
                        padding: "10px",
                        display: "flex",
                        flexDirection: "column",
                        gap: "6px",
                        background: "#fff",
                        color: "#111",
                      }}
                    >
                      <div
                        style={{
                          border: "1px solid #777",
                          borderRadius: "6px",
                          background: "#fff",
                          minHeight: "32px",
                          padding: "4px 8px",
                          fontSize: "12px",
                        }}
                      >
                        Search food
                      </div>
                      <div
                        style={{
                          border: "1px solid #777",
                          borderRadius: "6px",
                          background: "#fff",
                          minHeight: "64px",
                          padding: "4px 8px",
                          fontSize: "12px",
                        }}
                      >
                        <b>Nasi kerabu</b> · Okay
                        <br />
                        RM 8 · 1 km · 5 min ♡
                      </div>
                      <div
                        style={{
                          border: "1px solid #777",
                          borderRadius: "6px",
                          background: "#fff",
                          minHeight: "64px",
                          padding: "4px 8px",
                          fontSize: "12px",
                        }}
                      >
                        <b>Ayam gepuk</b> · Okay
                        <br />
                        RM 10 · 1.5 km ♡
                      </div>
                      <div
                        style={{
                          border: "1px solid #777",
                          borderRadius: "6px",
                          background: "#fff",
                          minHeight: "24px",
                          padding: "4px 8px",
                          fontSize: "12px",
                        }}
                      >
                        Home · Favorite · Profile
                      </div>
                    </div>
                    <figcaption style={{ fontSize: "13px" }}>
                      AI-refined (Claude)
                    </figcaption>
                  </figure>
                </div>
              </div>
              <div style={{ flex: "1 1 min(440px, 100%)", minWidth: 0 }}>
                <p style={{ margin: "0 0 8px", fontWeight: "700" }}>
                  Food detail
                </p>
                <div
                  style={{
                    display: "flex",
                    gap: "16px",
                    alignItems: "flex-start",
                  }}
                >
                  <figure
                    style={{
                      margin: "0",
                      flex: "1 1 0",
                      minWidth: 0,
                      maxWidth: "200px",
                    }}
                  >
                    <img
                      src="/images/c_detail.png"
                      alt="Original Food detail sketch"
                      style={{ width: "100%" }}
                    />
                    <figcaption style={{ fontSize: "13px" }}>
                      Original sketch
                    </figcaption>
                  </figure>
                  <figure
                    style={{
                      margin: "0",
                      flex: "1 1 0",
                      minWidth: 0,
                      maxWidth: "200px",
                    }}
                  >
                    <div
                      style={{
                        border: "2px solid #163828",
                        borderRadius: "20px",
                        padding: "10px",
                        display: "flex",
                        flexDirection: "column",
                        gap: "6px",
                        background: "#fff",
                        color: "#111",
                      }}
                    >
                      <div
                        style={{
                          border: "1px solid #777",
                          borderRadius: "6px",
                          background: "#fff",
                          minHeight: "32px",
                          padding: "4px 8px",
                          fontSize: "12px",
                        }}
                      >
                        ← Food name
                      </div>
                      <div
                        style={{
                          border: "1px solid #777",
                          borderRadius: "6px",
                          background: "#E6DECB",
                          minHeight: "90px",
                          padding: "4px 8px",
                          fontSize: "12px",
                        }}
                      >
                        Food photo
                      </div>
                      <div
                        style={{
                          border: "1px solid #777",
                          borderRadius: "6px",
                          background: "#fff",
                          minHeight: "32px",
                          padding: "4px 8px",
                          fontSize: "12px",
                        }}
                      >
                        Health label: Healthy pick
                      </div>
                      <div
                        style={{
                          border: "1px solid #777",
                          borderRadius: "6px",
                          background: "#fff",
                          minHeight: "32px",
                          padding: "4px 8px",
                          fontSize: "12px",
                        }}
                      >
                        Calories · Protein · Carbs
                      </div>
                      <div
                        style={{
                          border: "1px solid #777",
                          borderRadius: "6px",
                          background: "#fff",
                          minHeight: "32px",
                          padding: "4px 8px",
                          fontSize: "12px",
                        }}
                      >
                        Fat · Fiber · Sugar · Sodium
                      </div>
                      <div
                        style={{
                          border: "1px solid #777",
                          borderRadius: "6px",
                          background: "#cdebd5",
                          minHeight: "32px",
                          padding: "4px 8px",
                          fontSize: "12px",
                        }}
                      >
                        <b>Navigation</b>
                      </div>
                    </div>
                    <figcaption style={{ fontSize: "13px" }}>
                      AI-refined (Claude)
                    </figcaption>
                  </figure>
                </div>
              </div>
              <div style={{ flex: "1 1 min(440px, 100%)", minWidth: 0 }}>
                <p style={{ margin: "0 0 8px", fontWeight: "700" }}>Search</p>
                <div
                  style={{
                    display: "flex",
                    gap: "16px",
                    alignItems: "flex-start",
                  }}
                >
                  <figure
                    style={{
                      margin: "0",
                      flex: "1 1 0",
                      minWidth: 0,
                      maxWidth: "200px",
                    }}
                  >
                    <img
                      src="/images/c_search.png"
                      alt="Original Search sketch"
                      style={{ width: "100%" }}
                    />
                    <figcaption style={{ fontSize: "13px" }}>
                      Original sketch
                    </figcaption>
                  </figure>
                  <figure
                    style={{
                      margin: "0",
                      flex: "1 1 0",
                      minWidth: 0,
                      maxWidth: "200px",
                    }}
                  >
                    <div
                      style={{
                        border: "2px solid #163828",
                        borderRadius: "20px",
                        padding: "10px",
                        display: "flex",
                        flexDirection: "column",
                        gap: "6px",
                        background: "#fff",
                        color: "#111",
                      }}
                    >
                      <div
                        style={{
                          border: "1px solid #777",
                          borderRadius: "6px",
                          background: "#fff",
                          minHeight: "32px",
                          padding: "4px 8px",
                          fontSize: "12px",
                        }}
                      >
                        Search food ✕
                      </div>
                      <div
                        style={{
                          border: "1px solid #777",
                          borderRadius: "6px",
                          background: "#fff",
                          minHeight: "90px",
                          padding: "4px 8px",
                          fontSize: "12px",
                        }}
                      >
                        Recent
                        <br />
                        Ayam Gepuk ✕<br />
                        Kenyang Derr ✕<br />
                        Rosto ✕
                      </div>
                      <div
                        style={{
                          border: "1px solid #777",
                          borderRadius: "6px",
                          background: "#ddd",
                          minHeight: "80px",
                          padding: "4px 8px",
                          fontSize: "12px",
                        }}
                      >
                        Keyboard
                      </div>
                      <div
                        style={{
                          border: "1px solid #777",
                          borderRadius: "6px",
                          background: "#fff",
                          minHeight: "24px",
                          padding: "4px 8px",
                          fontSize: "12px",
                        }}
                      >
                        Home · Favorite · Profile
                      </div>
                    </div>
                    <figcaption style={{ fontSize: "13px" }}>
                      AI-refined (Claude)
                    </figcaption>
                  </figure>
                </div>
              </div>
              <div style={{ flex: "1 1 min(440px, 100%)", minWidth: 0 }}>
                <p style={{ margin: "0 0 8px", fontWeight: "700" }}>
                  Navigation
                </p>
                <div
                  style={{
                    display: "flex",
                    gap: "16px",
                    alignItems: "flex-start",
                  }}
                >
                  <figure
                    style={{
                      margin: "0",
                      flex: "1 1 0",
                      minWidth: 0,
                      maxWidth: "200px",
                    }}
                  >
                    <img
                      src="/images/c_nav.png"
                      alt="Original Navigation sketch"
                      style={{ width: "100%" }}
                    />
                    <figcaption style={{ fontSize: "13px" }}>
                      Original sketch
                    </figcaption>
                  </figure>
                  <figure
                    style={{
                      margin: "0",
                      flex: "1 1 0",
                      minWidth: 0,
                      maxWidth: "200px",
                    }}
                  >
                    <div
                      style={{
                        border: "2px solid #163828",
                        borderRadius: "20px",
                        padding: "10px",
                        display: "flex",
                        flexDirection: "column",
                        gap: "6px",
                        background: "#fff",
                        color: "#111",
                      }}
                    >
                      <div
                        style={{
                          border: "1px solid #777",
                          borderRadius: "6px",
                          background: "#fff",
                          minHeight: "32px",
                          padding: "4px 8px",
                          fontSize: "12px",
                        }}
                      >
                        Search restaurant
                      </div>
                      <div
                        style={{
                          border: "1px solid #777",
                          borderRadius: "6px",
                          background: "#d9e8d0",
                          minHeight: "140px",
                          padding: "4px 8px",
                          fontSize: "12px",
                        }}
                      >
                        Map with restaurant pins
                      </div>
                      <div
                        style={{
                          border: "1px solid #777",
                          borderRadius: "6px",
                          background: "#fff",
                          minHeight: "32px",
                          padding: "4px 8px",
                          fontSize: "12px",
                        }}
                      >
                        12 min · Turn left
                      </div>
                      <div
                        style={{
                          border: "1px solid #777",
                          borderRadius: "6px",
                          background: "#fff",
                          minHeight: "48px",
                          padding: "4px 8px",
                          fontSize: "12px",
                        }}
                      >
                        Restaurant, rating, price
                      </div>
                    </div>
                    <figcaption style={{ fontSize: "13px" }}>
                      AI-refined (Claude)
                    </figcaption>
                  </figure>
                </div>
              </div>
            </div>
            <h3
              style={{
                margin: "0",
                font: "italic 500 26px var(--serif), serif",
              }}
            >
              Context of use
            </h3>
            <div style={{ overflowX: "auto" }}>
              <table
                style={{
                  width: "100%",
                  borderCollapse: "collapse",
                  textAlign: "left",
                }}
              >
                <tbody>
                  <tr>
                    <td
                      style={{
                        borderBottom: "1px solid #BD8F52",
                        padding: "8px 12px 8px 0",
                        verticalAlign: "top",
                        fontWeight: "700",
                      }}
                    >
                      Situation
                    </td>
                    <td
                      style={{
                        borderBottom: "1px solid #BD8F52",
                        padding: "8px 12px 8px 0",
                        verticalAlign: "top",
                        fontWeight: "700",
                      }}
                    >
                      Design response
                    </td>
                  </tr>
                  <tr>
                    <td
                      style={{
                        borderBottom: "1px solid #BD8F52",
                        padding: "8px 12px 8px 0",
                        verticalAlign: "top",
                        fontWeight: "400",
                      }}
                    >
                      Between classes
                    </td>
                    <td
                      style={{
                        borderBottom: "1px solid #BD8F52",
                        padding: "8px 12px 8px 0",
                        verticalAlign: "top",
                        fontWeight: "400",
                      }}
                    >
                      Rating, price, distance and time on cards
                    </td>
                  </tr>
                  <tr>
                    <td
                      style={{
                        borderBottom: "1px solid #BD8F52",
                        padding: "8px 12px 8px 0",
                        verticalAlign: "top",
                        fontWeight: "400",
                      }}
                    >
                      Choosing healthier food
                    </td>
                    <td
                      style={{
                        borderBottom: "1px solid #BD8F52",
                        padding: "8px 12px 8px 0",
                        verticalAlign: "top",
                        fontWeight: "400",
                      }}
                    >
                      Health label and Healthiest Near You
                    </td>
                  </tr>
                  <tr>
                    <td
                      style={{
                        borderBottom: "1px solid #BD8F52",
                        padding: "8px 12px 8px 0",
                        verticalAlign: "top",
                        fontWeight: "400",
                      }}
                    >
                      Limited budget
                    </td>
                    <td
                      style={{
                        borderBottom: "1px solid #BD8F52",
                        padding: "8px 12px 8px 0",
                        verticalAlign: "top",
                        fontWeight: "400",
                      }}
                    >
                      Cheapest Near You and price range
                    </td>
                  </tr>
                  <tr>
                    <td
                      style={{
                        borderBottom: "1px solid #BD8F52",
                        padding: "8px 12px 8px 0",
                        verticalAlign: "top",
                        fontWeight: "400",
                      }}
                    >
                      Unfamiliar area
                    </td>
                    <td
                      style={{
                        borderBottom: "1px solid #BD8F52",
                        padding: "8px 12px 8px 0",
                        verticalAlign: "top",
                        fontWeight: "400",
                      }}
                    >
                      Map with directions
                    </td>
                  </tr>
                  <tr>
                    <td
                      style={{
                        borderBottom: "1px solid #BD8F52",
                        padding: "8px 12px 8px 0",
                        verticalAlign: "top",
                        fontWeight: "400",
                      }}
                    >
                      Past choice
                    </td>
                    <td
                      style={{
                        borderBottom: "1px solid #BD8F52",
                        padding: "8px 12px 8px 0",
                        verticalAlign: "top",
                        fontWeight: "400",
                      }}
                    >
                      Recent searches and Favorite
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <h3
              style={{
                margin: "0",
                font: "italic 500 26px var(--serif), serif",
              }}
            >
              Concept scores (proposed, AI-assisted)
            </h3>
            <div style={{ overflowX: "auto" }}>
              <table
                style={{
                  width: "100%",
                  borderCollapse: "collapse",
                  textAlign: "left",
                }}
              >
                <tbody>
                  <tr>
                    <td
                      style={{
                        borderBottom: "1px solid #BD8F52",
                        padding: "8px 12px 8px 0",
                        verticalAlign: "top",
                        fontWeight: "700",
                      }}
                    >
                      Concept
                    </td>
                    <td
                      style={{
                        borderBottom: "1px solid #BD8F52",
                        padding: "8px 12px 8px 0",
                        verticalAlign: "top",
                        fontWeight: "700",
                      }}
                    >
                      Total /25
                    </td>
                  </tr>
                  <tr>
                    <td
                      style={{
                        borderBottom: "1px solid #BD8F52",
                        padding: "8px 12px 8px 0",
                        verticalAlign: "top",
                        fontWeight: "400",
                      }}
                    >
                      Navigation and Information
                    </td>
                    <td
                      style={{
                        borderBottom: "1px solid #BD8F52",
                        padding: "8px 12px 8px 0",
                        verticalAlign: "top",
                        fontWeight: "400",
                      }}
                    >
                      23
                    </td>
                  </tr>
                  <tr>
                    <td
                      style={{
                        borderBottom: "1px solid #BD8F52",
                        padding: "8px 12px 8px 0",
                        verticalAlign: "top",
                        fontWeight: "400",
                      }}
                    >
                      Information Center
                    </td>
                    <td
                      style={{
                        borderBottom: "1px solid #BD8F52",
                        padding: "8px 12px 8px 0",
                        verticalAlign: "top",
                        fontWeight: "400",
                      }}
                    >
                      19
                    </td>
                  </tr>
                  <tr>
                    <td
                      style={{
                        borderBottom: "1px solid #BD8F52",
                        padding: "8px 12px 8px 0",
                        verticalAlign: "top",
                        fontWeight: "400",
                      }}
                    >
                      Navigation
                    </td>
                    <td
                      style={{
                        borderBottom: "1px solid #BD8F52",
                        padding: "8px 12px 8px 0",
                        verticalAlign: "top",
                        fontWeight: "400",
                      }}
                    >
                      19
                    </td>
                  </tr>
                  <tr>
                    <td
                      style={{
                        borderBottom: "1px solid #BD8F52",
                        padding: "8px 12px 8px 0",
                        verticalAlign: "top",
                        fontWeight: "400",
                      }}
                    >
                      Reviews and Sharing
                    </td>
                    <td
                      style={{
                        borderBottom: "1px solid #BD8F52",
                        padding: "8px 12px 8px 0",
                        verticalAlign: "top",
                        fontWeight: "400",
                      }}
                    >
                      17
                    </td>
                  </tr>
                  <tr>
                    <td
                      style={{
                        borderBottom: "1px solid #BD8F52",
                        padding: "8px 12px 8px 0",
                        verticalAlign: "top",
                        fontWeight: "400",
                      }}
                    >
                      Budgeting
                    </td>
                    <td
                      style={{
                        borderBottom: "1px solid #BD8F52",
                        padding: "8px 12px 8px 0",
                        verticalAlign: "top",
                        fontWeight: "400",
                      }}
                    >
                      14
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p style={{ margin: "0", maxWidth: "720px" }}>
              Criteria: user relevance, HMW alignment, usability, feasibility
              and value. The merged concept answers both where to find food and
              which food is healthy.
            </p>
            <div style={{ overflowX: "auto" }}>
              <table
                style={{
                  width: "100%",
                  borderCollapse: "collapse",
                  textAlign: "left",
                }}
              >
                <tbody>
                  <tr>
                    <td
                      style={{
                        borderBottom: "1px solid #BD8F52",
                        padding: "8px 12px 8px 0",
                        verticalAlign: "top",
                        fontWeight: "700",
                      }}
                    >
                      Criterion
                    </td>
                    <td
                      style={{
                        borderBottom: "1px solid #BD8F52",
                        padding: "8px 12px 8px 0",
                        verticalAlign: "top",
                        fontWeight: "700",
                      }}
                    >
                      Guiding question
                    </td>
                  </tr>
                  <tr>
                    <td
                      style={{
                        borderBottom: "1px solid #BD8F52",
                        padding: "8px 12px 8px 0",
                        verticalAlign: "top",
                        fontWeight: "400",
                      }}
                    >
                      User relevance
                    </td>
                    <td
                      style={{
                        borderBottom: "1px solid #BD8F52",
                        padding: "8px 12px 8px 0",
                        verticalAlign: "top",
                        fontWeight: "400",
                      }}
                    >
                      Does it address real student needs?
                    </td>
                  </tr>
                  <tr>
                    <td
                      style={{
                        borderBottom: "1px solid #BD8F52",
                        padding: "8px 12px 8px 0",
                        verticalAlign: "top",
                        fontWeight: "400",
                      }}
                    >
                      HMW alignment
                    </td>
                    <td
                      style={{
                        borderBottom: "1px solid #BD8F52",
                        padding: "8px 12px 8px 0",
                        verticalAlign: "top",
                        fontWeight: "400",
                      }}
                    >
                      Does it respond to the HMW?
                    </td>
                  </tr>
                  <tr>
                    <td
                      style={{
                        borderBottom: "1px solid #BD8F52",
                        padding: "8px 12px 8px 0",
                        verticalAlign: "top",
                        fontWeight: "400",
                      }}
                    >
                      Usability
                    </td>
                    <td
                      style={{
                        borderBottom: "1px solid #BD8F52",
                        padding: "8px 12px 8px 0",
                        verticalAlign: "top",
                        fontWeight: "400",
                      }}
                    >
                      Is it understandable and practical?
                    </td>
                  </tr>
                  <tr>
                    <td
                      style={{
                        borderBottom: "1px solid #BD8F52",
                        padding: "8px 12px 8px 0",
                        verticalAlign: "top",
                        fontWeight: "400",
                      }}
                    >
                      Feasibility
                    </td>
                    <td
                      style={{
                        borderBottom: "1px solid #BD8F52",
                        padding: "8px 12px 8px 0",
                        verticalAlign: "top",
                        fontWeight: "400",
                      }}
                    >
                      Can we prototype it in time?
                    </td>
                  </tr>
                  <tr>
                    <td
                      style={{
                        borderBottom: "1px solid #BD8F52",
                        padding: "8px 12px 8px 0",
                        verticalAlign: "top",
                        fontWeight: "400",
                      }}
                    >
                      Value
                    </td>
                    <td
                      style={{
                        borderBottom: "1px solid #BD8F52",
                        padding: "8px 12px 8px 0",
                        verticalAlign: "top",
                        fontWeight: "400",
                      }}
                    >
                      Is it meaningful to students?
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </div>
      <div id="prototype">
        <section
          style={{
            background: "#F4F1E8",
            color: "#1a1a1a",
            padding: "clamp(40px, 8vw, 72px) clamp(16px, 5vw, 24px)",
          }}
        >
          <div
            style={{
              maxWidth: "1040px",
              margin: "0 auto",
              display: "flex",
              flexDirection: "column",
              gap: "32px",
            }}
          >
            <h2
              style={{
                margin: "0",
                font: "500 clamp(28px, 6vw, 40px)/1.25 var(--serif), serif",
              }}
            >
              Phase 2: Design and prototype
            </h2>
            <h3
              style={{
                margin: "0",
                font: "italic 500 26px var(--serif), serif",
              }}
            >
              Sitemap
            </h3>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "8px",
                alignItems: "center",
              }}
            >
              <span
                style={{ border: "1px solid #BD8F52", padding: "8px 12px" }}
              >
                Home
              </span>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "32px" }}>
              <div
                style={{
                  flex: "1 1 min(260px, 100%)",
                  borderTop: "2px solid #BD8F52",
                  paddingTop: "16px",
                }}
              >
                <h3
                  style={{
                    margin: "0 0 8px",
                    font: "italic 500 24px var(--serif), serif",
                  }}
                >
                  Search
                </h3>
                <p style={{ margin: "0" }}>Recent searches, results, filter</p>
              </div>
              <div
                style={{
                  flex: "1 1 min(260px, 100%)",
                  borderTop: "2px solid #BD8F52",
                  paddingTop: "16px",
                }}
              >
                <h3
                  style={{
                    margin: "0 0 8px",
                    font: "italic 500 24px var(--serif), serif",
                  }}
                >
                  Food Detail
                </h3>
                <p style={{ margin: "0" }}>
                  Macros, health summary, nutrition, Map
                </p>
              </div>
              <div
                style={{
                  flex: "1 1 min(260px, 100%)",
                  borderTop: "2px solid #BD8F52",
                  paddingTop: "16px",
                }}
              >
                <h3
                  style={{
                    margin: "0 0 8px",
                    font: "italic 500 24px var(--serif), serif",
                  }}
                >
                  Favorite
                </h3>
                <p style={{ margin: "0" }}>Saved food</p>
              </div>
              <div
                style={{
                  flex: "1 1 min(260px, 100%)",
                  borderTop: "2px solid #BD8F52",
                  paddingTop: "16px",
                }}
              >
                <h3
                  style={{
                    margin: "0 0 8px",
                    font: "italic 500 24px var(--serif), serif",
                  }}
                >
                  Profile
                </h3>
                <p style={{ margin: "0" }}>Personal details</p>
              </div>
            </div>
            <h3
              style={{
                margin: "0",
                font: "italic 500 26px var(--serif), serif",
              }}
            >
              Task flow
            </h3>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "8px",
                alignItems: "center",
              }}
            >
              <span
                style={{ border: "1px solid #BD8F52", padding: "8px 12px" }}
              >
                Open app
              </span>
              <span aria-hidden="true">→</span>
              <span
                style={{ border: "1px solid #BD8F52", padding: "8px 12px" }}
              >
                Browse or search
              </span>
              <span aria-hidden="true">→</span>
              <span
                style={{ border: "1px solid #BD8F52", padding: "8px 12px" }}
              >
                Compare
              </span>
              <span aria-hidden="true">→</span>
              <span
                style={{ border: "1px solid #BD8F52", padding: "8px 12px" }}
              >
                Check nutrition
              </span>
              <span aria-hidden="true">→</span>
              <span
                style={{ border: "1px solid #BD8F52", padding: "8px 12px" }}
              >
                Suitable? If no, compare again
              </span>
              <span aria-hidden="true">→</span>
              <span
                style={{ border: "1px solid #BD8F52", padding: "8px 12px" }}
              >
                Tap Navigation
              </span>
              <span aria-hidden="true">→</span>
              <span
                style={{ border: "1px solid #BD8F52", padding: "8px 12px" }}
              >
                Arrive
              </span>
            </div>
            <h3
              style={{
                margin: "0",
                font: "italic 500 26px var(--serif), serif",
              }}
            >
              User flow
            </h3>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "8px",
                alignItems: "center",
              }}
            >
              <span
                style={{ border: "1px solid #BD8F52", padding: "8px 12px" }}
              >
                Home
              </span>
              <span aria-hidden="true">→</span>
              <span
                style={{ border: "1px solid #BD8F52", padding: "8px 12px" }}
              >
                Search
              </span>
              <span aria-hidden="true">→</span>
              <span
                style={{ border: "1px solid #BD8F52", padding: "8px 12px" }}
              >
                Results
              </span>
              <span aria-hidden="true">→</span>
              <span
                style={{ border: "1px solid #BD8F52", padding: "8px 12px" }}
              >
                Food Detail
              </span>
              <span aria-hidden="true">→</span>
              <span
                style={{ border: "1px solid #BD8F52", padding: "8px 12px" }}
              >
                Map
              </span>
            </div>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "8px",
                alignItems: "center",
              }}
            >
              <span
                style={{ border: "1px solid #BD8F52", padding: "8px 12px" }}
              >
                Bottom bar
              </span>
              <span aria-hidden="true">→</span>
              <span
                style={{ border: "1px solid #BD8F52", padding: "8px 12px" }}
              >
                Favorite
              </span>
              <span aria-hidden="true">→</span>
              <span
                style={{ border: "1px solid #BD8F52", padding: "8px 12px" }}
              >
                Food Detail
              </span>
            </div>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "8px",
                alignItems: "center",
              }}
            >
              <span
                style={{ border: "1px solid #BD8F52", padding: "8px 12px" }}
              >
                Bottom bar
              </span>
              <span aria-hidden="true">→</span>
              <span
                style={{ border: "1px solid #BD8F52", padding: "8px 12px" }}
              >
                Profile
              </span>
            </div>
            <h3
              style={{
                margin: "0",
                font: "italic 500 26px var(--serif), serif",
              }}
            >
              Wireframes
            </h3>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "24px" }}>
              {wireframes.map(([title, ...blocks]) => (
                <figure
                  key={title}
                  style={{ margin: 0, width: "min(200px, calc(50% - 12px))" }}
                >
                  <div
                    style={{
                      border: "2px solid #555",
                      borderRadius: "20px",
                      padding: "10px",
                      height: "100%",
                      minHeight: "340px",
                      display: "flex",
                      flexDirection: "column",
                      gap: "6px",
                      background: "#fff",
                      color: "#333",
                      boxSizing: "border-box",
                    }}
                  >
                    {blocks.map((block, i) => {
                      const [label, height] = block.split("|");
                      return (
                        <div
                          key={i}
                          style={{
                            border: "1px solid #888",
                            borderRadius: "6px",
                            background: label.startsWith("[") ? "#ddd" : "#fff",
                            minHeight: `${height ?? 28}px`,
                            padding: "4px 8px",
                            fontSize: "11px",
                            marginTop: i === blocks.length - 1 ? "auto" : 0,
                          }}
                        >
                          {label}
                        </div>
                      );
                    })}
                  </div>
                  <figcaption style={{ fontSize: "14px", marginTop: "4px" }}>
                    {title}
                  </figcaption>
                </figure>
              ))}
            </div>
            <p style={{ margin: "0", maxWidth: "720px" }}>
              Hierarchy: search first, then the largest image, name and key
              numbers, then actions. Bottom bar on main screens.
            </p>
            <div style={{ overflowX: "auto" }}>
              <table
                style={{
                  width: "100%",
                  borderCollapse: "collapse",
                  textAlign: "left",
                }}
              >
                <tbody>
                  <tr>
                    <td
                      style={{
                        borderBottom: "1px solid #BD8F52",
                        padding: "8px 12px 8px 0",
                        verticalAlign: "top",
                        fontWeight: "700",
                      }}
                    >
                      Flow step
                    </td>
                    <td
                      style={{
                        borderBottom: "1px solid #BD8F52",
                        padding: "8px 12px 8px 0",
                        verticalAlign: "top",
                        fontWeight: "700",
                      }}
                    >
                      Wireframe
                    </td>
                    <td
                      style={{
                        borderBottom: "1px solid #BD8F52",
                        padding: "8px 12px 8px 0",
                        verticalAlign: "top",
                        fontWeight: "700",
                      }}
                    >
                      Screen
                    </td>
                  </tr>
                  <tr>
                    <td
                      style={{
                        borderBottom: "1px solid #BD8F52",
                        padding: "8px 12px 8px 0",
                        verticalAlign: "top",
                        fontWeight: "400",
                      }}
                    >
                      Browse
                    </td>
                    <td
                      style={{
                        borderBottom: "1px solid #BD8F52",
                        padding: "8px 12px 8px 0",
                        verticalAlign: "top",
                        fontWeight: "400",
                      }}
                    >
                      W1
                    </td>
                    <td
                      style={{
                        borderBottom: "1px solid #BD8F52",
                        padding: "8px 12px 8px 0",
                        verticalAlign: "top",
                        fontWeight: "400",
                      }}
                    >
                      Home
                    </td>
                  </tr>
                  <tr>
                    <td
                      style={{
                        borderBottom: "1px solid #BD8F52",
                        padding: "8px 12px 8px 0",
                        verticalAlign: "top",
                        fontWeight: "400",
                      }}
                    >
                      Search
                    </td>
                    <td
                      style={{
                        borderBottom: "1px solid #BD8F52",
                        padding: "8px 12px 8px 0",
                        verticalAlign: "top",
                        fontWeight: "400",
                      }}
                    >
                      W3
                    </td>
                    <td
                      style={{
                        borderBottom: "1px solid #BD8F52",
                        padding: "8px 12px 8px 0",
                        verticalAlign: "top",
                        fontWeight: "400",
                      }}
                    >
                      Search results
                    </td>
                  </tr>
                  <tr>
                    <td
                      style={{
                        borderBottom: "1px solid #BD8F52",
                        padding: "8px 12px 8px 0",
                        verticalAlign: "top",
                        fontWeight: "400",
                      }}
                    >
                      View food
                    </td>
                    <td
                      style={{
                        borderBottom: "1px solid #BD8F52",
                        padding: "8px 12px 8px 0",
                        verticalAlign: "top",
                        fontWeight: "400",
                      }}
                    >
                      W2
                    </td>
                    <td
                      style={{
                        borderBottom: "1px solid #BD8F52",
                        padding: "8px 12px 8px 0",
                        verticalAlign: "top",
                        fontWeight: "400",
                      }}
                    >
                      Food Detail
                    </td>
                  </tr>
                  <tr>
                    <td
                      style={{
                        borderBottom: "1px solid #BD8F52",
                        padding: "8px 12px 8px 0",
                        verticalAlign: "top",
                        fontWeight: "400",
                      }}
                    >
                      Navigate
                    </td>
                    <td
                      style={{
                        borderBottom: "1px solid #BD8F52",
                        padding: "8px 12px 8px 0",
                        verticalAlign: "top",
                        fontWeight: "400",
                      }}
                    >
                      W5
                    </td>
                    <td
                      style={{
                        borderBottom: "1px solid #BD8F52",
                        padding: "8px 12px 8px 0",
                        verticalAlign: "top",
                        fontWeight: "400",
                      }}
                    >
                      Map
                    </td>
                  </tr>
                  <tr>
                    <td
                      style={{
                        borderBottom: "1px solid #BD8F52",
                        padding: "8px 12px 8px 0",
                        verticalAlign: "top",
                        fontWeight: "400",
                      }}
                    >
                      Save
                    </td>
                    <td
                      style={{
                        borderBottom: "1px solid #BD8F52",
                        padding: "8px 12px 8px 0",
                        verticalAlign: "top",
                        fontWeight: "400",
                      }}
                    >
                      W4
                    </td>
                    <td
                      style={{
                        borderBottom: "1px solid #BD8F52",
                        padding: "8px 12px 8px 0",
                        verticalAlign: "top",
                        fontWeight: "400",
                      }}
                    >
                      Favorite
                    </td>
                  </tr>
                  <tr>
                    <td
                      style={{
                        borderBottom: "1px solid #BD8F52",
                        padding: "8px 12px 8px 0",
                        verticalAlign: "top",
                        fontWeight: "400",
                      }}
                    >
                      Account
                    </td>
                    <td
                      style={{
                        borderBottom: "1px solid #BD8F52",
                        padding: "8px 12px 8px 0",
                        verticalAlign: "top",
                        fontWeight: "400",
                      }}
                    >
                      W6
                    </td>
                    <td
                      style={{
                        borderBottom: "1px solid #BD8F52",
                        padding: "8px 12px 8px 0",
                        verticalAlign: "top",
                        fontWeight: "400",
                      }}
                    >
                      Profile
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <h3
              style={{
                margin: "0",
                font: "italic 500 26px var(--serif), serif",
              }}
            >
              Prototype
            </h3>
            <p style={{ margin: "0", maxWidth: "720px" }}>
              Every food card has a health label (Healthy pick, Okay, Less
              healthy) based on calories, sugar, sodium and fat. It uses sample
              data and is not medical advice.
            </p>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "24px",
                alignItems: "flex-start",
              }}
            >
              <figure
                style={{ margin: "0", width: "min(230px, calc(50% - 12px))" }}
              >
                <img
                  src="/images/home.png"
                  alt="Home"
                  style={{ width: "100%" }}
                />
                <figcaption style={{ fontSize: "14px" }}>Home</figcaption>
              </figure>
              <figure
                style={{ margin: "0", width: "min(230px, calc(50% - 12px))" }}
              >
                <img
                  src="/images/search.png"
                  alt="Search results"
                  style={{ width: "100%" }}
                />
                <figcaption style={{ fontSize: "14px" }}>
                  Search results
                </figcaption>
              </figure>
              <figure
                style={{ margin: "0", width: "min(230px, calc(50% - 12px))" }}
              >
                <img
                  src="/images/detail.png"
                  alt="Food Detail"
                  style={{ width: "100%" }}
                />
                <figcaption style={{ fontSize: "14px" }}>
                  Food Detail
                </figcaption>
              </figure>
              <figure
                style={{ margin: "0", width: "min(230px, calc(50% - 12px))" }}
              >
                <img
                  src="/images/fav.png"
                  alt="Favorite"
                  style={{ width: "100%" }}
                />
                <figcaption style={{ fontSize: "14px" }}>Favorite</figcaption>
              </figure>
              <figure
                style={{ margin: "0", width: "min(230px, calc(50% - 12px))" }}
              >
                <img
                  src="/images/map.png"
                  alt="Map (versi awal)"
                  style={{ width: "100%" }}
                />
                <figcaption style={{ fontSize: "14px" }}>
                  Map (versi awal)
                </figcaption>
              </figure>
              <figure
                style={{ margin: "0", width: "min(230px, calc(50% - 12px))" }}
              >
                <img
                  src="/images/profile.png"
                  alt="Profile (versi awal)"
                  style={{ width: "100%" }}
                />
                <figcaption style={{ fontSize: "14px" }}>
                  Profile (versi awal)
                </figcaption>
              </figure>
            </div>
            <h3
              style={{
                margin: "0",
                font: "italic 500 26px var(--serif), serif",
              }}
            >
              Key interactions
            </h3>
            <div style={{ overflowX: "auto" }}>
              <table
                style={{
                  width: "100%",
                  borderCollapse: "collapse",
                  textAlign: "left",
                }}
              >
                <tbody>
                  <tr>
                    <td
                      style={{
                        borderBottom: "1px solid #BD8F52",
                        padding: "8px 12px 8px 0",
                        verticalAlign: "top",
                        fontWeight: "700",
                      }}
                    >
                      Task
                    </td>
                    <td
                      style={{
                        borderBottom: "1px solid #BD8F52",
                        padding: "8px 12px 8px 0",
                        verticalAlign: "top",
                        fontWeight: "700",
                      }}
                    >
                      Steps
                    </td>
                  </tr>
                  <tr>
                    <td
                      style={{
                        borderBottom: "1px solid #BD8F52",
                        padding: "8px 12px 8px 0",
                        verticalAlign: "top",
                        fontWeight: "400",
                      }}
                    >
                      Search
                    </td>
                    <td
                      style={{
                        borderBottom: "1px solid #BD8F52",
                        padding: "8px 12px 8px 0",
                        verticalAlign: "top",
                        fontWeight: "400",
                      }}
                    >
                      Home, search bar, results
                    </td>
                  </tr>
                  <tr>
                    <td
                      style={{
                        borderBottom: "1px solid #BD8F52",
                        padding: "8px 12px 8px 0",
                        verticalAlign: "top",
                        fontWeight: "400",
                      }}
                    >
                      Decide
                    </td>
                    <td
                      style={{
                        borderBottom: "1px solid #BD8F52",
                        padding: "8px 12px 8px 0",
                        verticalAlign: "top",
                        fontWeight: "400",
                      }}
                    >
                      Card, Food Detail, health label
                    </td>
                  </tr>
                  <tr>
                    <td
                      style={{
                        borderBottom: "1px solid #BD8F52",
                        padding: "8px 12px 8px 0",
                        verticalAlign: "top",
                        fontWeight: "400",
                      }}
                    >
                      Navigate
                    </td>
                    <td
                      style={{
                        borderBottom: "1px solid #BD8F52",
                        padding: "8px 12px 8px 0",
                        verticalAlign: "top",
                        fontWeight: "400",
                      }}
                    >
                      Food Detail, Navigation, route
                    </td>
                  </tr>
                  <tr>
                    <td
                      style={{
                        borderBottom: "1px solid #BD8F52",
                        padding: "8px 12px 8px 0",
                        verticalAlign: "top",
                        fontWeight: "400",
                      }}
                    >
                      Revisit
                    </td>
                    <td
                      style={{
                        borderBottom: "1px solid #BD8F52",
                        padding: "8px 12px 8px 0",
                        verticalAlign: "top",
                        fontWeight: "400",
                      }}
                    >
                      Heart, Favorite, saved card
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p style={{ margin: "0", maxWidth: "720px" }}>
              This helps students discover, compare, decide and get to healthier
              food in a few taps.
            </p>
            <p style={{ margin: "0" }}>
              <a
                href="https://www.figma.com/design/lwEsxBOaAlUqYWrY6CbDEj/ui-ux-HCI?node-id=0-1&amp;t=kfydW1GvKfMxOqB6-1"
                target="_blank"
                rel="noopener"
                style={{
                  display: "inline-block",
                  padding: "14px 28px",
                  background: "#9A4818",
                  color: "#F4F1E8",
                  textDecoration: "none",
                }}
              >
                Try the Figma prototype
              </a>
            </p>
          </div>
        </section>
        <section
          style={{
            background: "#9A4818",
            color: "#F4F1E8",
            padding: "clamp(40px, 8vw, 72px) clamp(16px, 5vw, 24px)",
          }}
        >
          <div
            style={{
              maxWidth: "1040px",
              margin: "0 auto",
              display: "flex",
              flexDirection: "column",
              gap: "32px",
            }}
          >
            <h2
              style={{
                margin: "0",
                font: "500 clamp(28px, 6vw, 40px)/1.25 var(--serif), serif",
              }}
            >
              Our team
            </h2>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "32px" }}>
              <div
                style={{
                  flex: "1 1 min(260px, 100%)",
                  borderTop: "2px solid #BD8F52",
                  paddingTop: "16px",
                }}
              >
                <h3
                  style={{
                    margin: "0 0 8px",
                    font: "italic 500 24px var(--serif), serif",
                  }}
                >
                  Rafie Fadhillah Fatroni
                </h3>
                <p style={{ margin: "0" }}>Project Leader</p>
              </div>
              <div
                style={{
                  flex: "1 1 min(260px, 100%)",
                  borderTop: "2px solid #BD8F52",
                  paddingTop: "16px",
                }}
              >
                <h3
                  style={{
                    margin: "0 0 8px",
                    font: "italic 500 24px var(--serif), serif",
                  }}
                >
                  Ahmad Saihan Khan
                </h3>
                <p style={{ margin: "0" }}>UX Discovery Facilitator</p>
              </div>
              <div
                style={{
                  flex: "1 1 min(260px, 100%)",
                  borderTop: "2px solid #BD8F52",
                  paddingTop: "16px",
                }}
              >
                <h3
                  style={{
                    margin: "0 0 8px",
                    font: "italic 500 24px var(--serif), serif",
                  }}
                >
                  Muhammad Faiz Zulkarnain
                </h3>
                <p style={{ margin: "0" }}>Documentation Lead</p>
              </div>
              <div
                style={{
                  flex: "1 1 min(260px, 100%)",
                  borderTop: "2px solid #BD8F52",
                  paddingTop: "16px",
                }}
              >
                <h3
                  style={{
                    margin: "0 0 8px",
                    font: "italic 500 24px var(--serif), serif",
                  }}
                >
                  Purshotharan
                </h3>
                <p style={{ margin: "0" }}>UX Analysis Lead</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
