"use client";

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
      <style jsx global>{`
        *, *::before, *::after { box-sizing: border-box; }
        html { scroll-behavior: smooth; }
        body { margin: 0; }
        main { width: 100%; min-width: 0; overflow-x: hidden; }
        main img { display: block; max-width: 100%; height: auto; object-fit: contain; }
        main figure { min-width: 0; }
        main table { max-width: 100%; }
        main nav { width: 100%; }
        main a { overflow-wrap: anywhere; }
        #phase3 .phase3-profile-figure { width: 100%; max-width: 190px; margin: 0 auto; }
        #phase3 .phase3-navigation-figure { width: 100%; max-width: 250px; margin: 0 auto; }
        #phase3 img { width: 100%; max-width: 100%; max-height: 430px; height: auto; object-fit: contain; }
        @media (max-width: 640px) {
          main { font-size: 15px !important; }
          main nav { gap: 10px !important; padding: 12px !important; font-size: 14px; }
          main section { padding-left: 16px !important; padding-right: 16px !important; }
          #phase3 { scroll-margin-top: 12px; }
          #phase3 table { min-width: 560px; font-size: 13px; }
          #phase3 .phase3-profile-figure { max-width: 155px; }
          #phase3 .phase3-navigation-figure { max-width: 210px; }
        }
      `}</style>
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
        <a href="#phase3">Phase 3 · Testing</a>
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
            
          </div>
        </section>

        <section
          id="phase3"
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
            <p style={{ margin: 0, color: "#BD8F52", fontWeight: 700 }}>
              PHASE 3 · UX WORKSHOP: CRITIQUE
            </p>
            <h2
              style={{
                margin: 0,
                font: "500 clamp(28px, 6vw, 40px)/1.25 var(--serif), serif",
              }}
            >
              Testing with users and improving the prototype
            </h2>
            <p style={{ margin: 0, maxWidth: "760px" }}>
              We exposed the clickable food discovery prototype to five
              students from other groups. Their feedback helped us identify
              areas that needed clearer navigation, more accessible actions
              and a more consistent visual design.
            </p>

            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "8px",
                alignItems: "center",
              }}
            >
              {["Prototype", "Test with users", "Collect feedback", "Analyse", "Iterate"].map((item, index) => (
                <span key={item} style={{ display: "flex", gap: "8px", alignItems: "center" }}>
                  <span style={{ border: "1px solid #BD8F52", padding: "8px 12px" }}>{item}</span>
                  {index < 4 && <span aria-hidden="true">→</span>}
                </span>
              ))}
            </div>

            <div style={{ borderTop: "1px solid #BD8F52", paddingTop: "24px", display: "flex", flexDirection: "column", gap: "20px" }}>
              <h3 style={{ margin: 0, font: "italic 500 26px var(--serif), serif" }}>
                1. Usability Testing
              </h3>
              <h4 style={{ margin: 0, fontSize: "18px" }}>Testing objectives</h4>
              <p style={{ margin: 0, maxWidth: "760px" }}>
                To understand whether students can explore the prototype,
                find food information, understand the navigation and use
                important profile actions. We also wanted to discover visual
                or interaction problems that the design team might overlook.
              </p>

              <h4 style={{ margin: 0, fontSize: "18px" }}>Participants (Users)</h4>
              <p style={{ margin: 0 }}>
                Five students from other groups were invited to review the
                clickable prototype and share their thoughts.
              </p>
              <div style={{ overflowX: "auto" }}>
                <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left" }}>
                  <thead>
                    <tr>
                      {["Participant", "Feedback captured", "Main area"].map((x) => (
                        <th key={x} style={{ borderBottom: "1px solid #BD8F52", padding: "10px 12px 10px 0", verticalAlign: "top" }}>{x}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      ["01 · Chari", "Yes", "Visual simplicity, Sign Out and additional options"],
                      ["02 · Hidayatul Aishah (Aina)", "Yes", "Sign Out on the Profile page"],
                      ["03 · Nur Alya Batrisya", "Yes", "Navigation buttons and a direct Location shortcut"],
                      ["04 · Azur Hafiz", "Yes", "Profile visual consistency and FAQ / help"],
                      ["05 · Participant 5", "All aspects were okay", "No specific usability issue identified"],
                    ].map((row) => (
                      <tr key={row[0]}>
                        {row.map((cell, i) => (
                          <td key={i} style={{ borderBottom: "1px solid rgba(189,143,82,.45)", padding: "10px 12px 10px 0", verticalAlign: "top" }}>{cell}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <h4 style={{ margin: 0, fontSize: "18px" }}>Briefing for test users</h4>
              <div style={{ background: "#F4F1E8", color: "#1a1a1a", padding: "20px", borderLeft: "3px solid #BD8F52" }}>
                <p style={{ margin: "0 0 10px", fontWeight: 700 }}>Read before the session</p>
                <p style={{ margin: 0 }}>
                  We are developing a food discovery application to help
                  students find food options and understand basic nutritional
                  information. We would like you to explore our prototype and
                  share your honest opinions. There are no right or wrong
                  answers. We are testing the design, not your ability. Your
                  feedback will help us improve the experience.
                </p>
              </div>

              <h4 style={{ margin: 0, fontSize: "18px" }}>Task sheet · Scenarios</h4>
              <p style={{ margin: 0, maxWidth: "760px" }}>
                Imagine that you are a student looking for a meal near campus
                and want to make an informed food choice.
              </p>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 220px), 1fr))", gap: "12px" }}>
                {[
                  ["01 · Find food", "Explore the application and find a restaurant or food option."],
                  ["02 · Check information", "Open a food item and review its nutritional information."],
                  ["03 · Get directions", "Find the location of the restaurant and explore the route options."],
                  ["04 · Use your profile", "Open the Profile page and identify the available account actions."],
                ].map(([title, desc]) => (
                  <div key={title} style={{ border: "1px solid #BD8F52", padding: "16px" }}>
                    <p style={{ margin: "0 0 8px", fontWeight: 700 }}>{title}</p>
                    <p style={{ margin: 0, fontSize: "15px" }}>{desc}</p>
                  </div>
                ))}
              </div>
              <p style={{ margin: 0, fontSize: "14px", color: "#D9D0BC" }}>
                These scenarios describe the areas being reviewed; they are
                not interface instructions.
              </p>

              <h4 style={{ margin: 0, fontSize: "18px" }}>Testing procedure</h4>
              <ol style={{ margin: 0, paddingLeft: "22px" }}>
                <li>Introduce the purpose of the application and the testing session.</li>
                <li>Let each participant explore the clickable prototype and review the task scenarios.</li>
                <li>Ask participants to share comments about the layout, navigation and available actions.</li>
                <li>Record their comments and identify recurring usability concerns.</li>
                <li>Review the findings and use them to guide prototype improvements.</li>
              </ol>

              <h4 style={{ margin: 0, fontSize: "18px" }}>Screenshots / photos of testing</h4>
              <p style={{ margin: 0 }}>
                Add the original session photographs or video stills below.
                Each image should identify the participant and show the
                testing activity. The prototype screenshots in the iteration
                section are design evidence, not substitutes for photographs
                of the actual sessions.
              </p>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 230px), 1fr))",
                  gap: "16px",
                  alignItems: "start",
                }}
              >
                <figure style={{ margin: 0, minWidth: 0 }}>
                  <img
                    src="/images/participant-01.webp"
                    alt="Usability testing participant wearing a white shirt and glasses"
                    style={{ width: "100%", height: "auto", display: "block", borderRadius: "4px" }}
                  />
                  <figcaption style={{ fontSize: "14px", marginTop: "8px" }}>
                    Participant 05 · Overall feedback: everything was okay
                  </figcaption>
                </figure>
                <figure style={{ margin: 0, minWidth: 0 }}>
                  <img
                    src="/images/participant-02.webp"
                    alt="Usability testing session with a participant in a black jacket"
                    style={{ width: "100%", height: "auto", display: "block", borderRadius: "4px" }}
                  />
                  <figcaption style={{ fontSize: "14px", marginTop: "8px" }}>
                    Testing session · Feedback recorded in interview notes
                  </figcaption>
                </figure>
                <figure style={{ margin: 0, minWidth: 0 }}>
                  <img
                    src="/images/participant-03.webp"
                    alt="Usability testing session with a participant wearing a navy university shirt"
                    style={{ width: "100%", height: "auto", display: "block", borderRadius: "4px" }}
                  />
                  <figcaption style={{ fontSize: "14px", marginTop: "8px" }}>
                    Testing session · Feedback recorded in interview notes
                  </figcaption>
                </figure>
                <figure style={{ margin: 0, minWidth: 0 }}>
                  <img
                    src="/images/participant-04.webp"
                    alt="Usability testing session with a participant wearing a maroon outfit and black hijab"
                    style={{ width: "100%", height: "auto", display: "block", borderRadius: "4px" }}
                  />
                  <figcaption style={{ fontSize: "14px", marginTop: "8px" }}>
                    Hidayatul Aishah (Aina) · Interview feedback
                  </figcaption>
                </figure>
                <figure style={{ margin: 0, minWidth: 0 }}>
                  <img
                    src="/images/participant-05.webp"
                    alt="Usability testing session with a participant wearing a beige outfit and black hijab"
                    style={{ width: "100%", height: "auto", display: "block", borderRadius: "4px" }}
                  />
                  <figcaption style={{ fontSize: "14px", marginTop: "8px" }}>
                    Nur Alya Batrisya · Interview feedback
                  </figcaption>
                </figure>
              </div>
              <p style={{ margin: 0, fontSize: "13px", color: "#D9D0BC" }}>
                Photo captions identify the two female interview participants by the tentative
                name pairing selected for this portfolio. Please verify the pairing before
                publishing. The participant in the white shirt and glasses gave no recorded
                verbal feedback, so no opinion is attributed to them.
              </p>

              <h4 style={{ margin: 0, fontSize: "18px" }}>Observation notes</h4>
              <ul style={{ margin: 0, paddingLeft: "22px" }}>
                <li>Chari felt that the interface was very simple and suggested adding more available options.</li>
                <li>Aina considered the other parts acceptable and specifically suggested adding Sign Out to Profile.</li>
                <li>Nur Alya felt that navigation was too simple and suggested additional buttons and a direct Location shortcut.</li>
                <li>Azur felt that the Profile design did not visually align with the other screens and suggested a question / FAQ feature.</li>
                <li>The fifth participant felt that all aspects of the prototype were okay and did not identify a specific usability issue.</li>
              </ul>
            </div>

            <div style={{ borderTop: "1px solid #BD8F52", paddingTop: "24px", display: "flex", flexDirection: "column", gap: "20px" }}>
              <h3 style={{ margin: 0, font: "italic 500 26px var(--serif), serif" }}>
                2. UX Findings &amp; Analysis
              </h3>
              <h4 style={{ margin: 0, fontSize: "18px" }}>Key observations and supporting evidence</h4>
              <div style={{ overflowX: "auto" }}>
                <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left" }}>
                  <thead>
                    <tr>
                      {["User", "Evidence / feedback", "Usability problem", "UX implication"].map((x) => (
                        <th key={x} style={{ borderBottom: "1px solid #BD8F52", padding: "10px 12px 10px 0", verticalAlign: "top" }}>{x}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      ["01 · Chari", "“Very simple, is it?” / “There's no sign of button, right?”", "The interface felt sparse and an important account action was not visible.", "Make important actions easier to discover and provide useful options without overcrowding the screen."],
                      ["02 · Aina", "“Maybe profile ke boleh tambah sign out.”", "Sign Out was not sufficiently visible on Profile.", "Place account actions clearly on the Profile page."],
                      ["03 · Nur Alya", "“The navigation is a bit simple.” / suggested a Location shortcut.", "Navigation offered limited visible shortcuts and required extra movement to reach location.", "Provide direct access to location and make navigation actions easier to find."],
                      ["04 · Azur", "Profile was “not really aligned” and looked “childish”; suggested a question feature.", "Profile visual style was inconsistent; users may also need a help channel.", "Align Profile styling with the rest of the product and make help discoverable."],
                      ["05 · Participant 5", "“Everything is okay.”", "The participant did not identify a specific usability problem.", "The current experience was generally acceptable to this participant; continue considering the improvement suggestions raised by other users."],
                    ].map((row) => (
                      <tr key={row[0]}>
                        {row.map((cell, i) => (
                          <td key={i} style={{ borderBottom: "1px solid rgba(189,143,82,.45)", padding: "10px 12px 10px 0", verticalAlign: "top" }}>{cell}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <h4 style={{ margin: 0, fontSize: "18px" }}>Priority and severity</h4>
              <p style={{ margin: 0, maxWidth: "760px" }}>
                The priorities below are the design team's qualitative
                assessment of the feedback, not measured severity scores.
              </p>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 210px), 1fr))", gap: "12px" }}>
                {[
                  ["High · Profile actions", "Sign Out should be visible and easy to locate."],
                  ["High · Navigation access", "Location access should be direct and easy to discover."],
                  ["Medium · Visual consistency", "Profile should follow the visual language of the other screens."],
                  ["Medium · Additional help", "A FAQ / help entry can support users who need assistance."],
                  ["Low · More options", "Additional menu options should be useful and should not add unnecessary complexity."],
                ].map(([title, desc]) => (
                  <div key={title} style={{ borderTop: "2px solid #BD8F52", paddingTop: "12px" }}>
                    <p style={{ margin: "0 0 6px", fontWeight: 700 }}>{title}</p>
                    <p style={{ margin: 0, fontSize: "15px" }}>{desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ borderTop: "1px solid #BD8F52", paddingTop: "24px", display: "flex", flexDirection: "column", gap: "20px" }}>
              <h3 style={{ margin: 0, font: "italic 500 26px var(--serif), serif" }}>
                3. Prototype Iteration
              </h3>
              <p style={{ margin: 0, maxWidth: "760px" }}>
                We used the feedback to refine the Profile and Navigation
                experience. The comparisons below show the supplied earlier
                and revised screens.
              </p>

              <h4 style={{ margin: 0, fontSize: "18px" }}>Iteration 01 · Profile visual design and account actions</h4>
              <p style={{ margin: 0 }}>
                Before: the earlier Profile screen used a bright green panel
                and did not provide the same visual structure as the other
                screens. Finding: users asked for a visible Sign Out action
                and a more consistent, professional Profile design. Design
                change: reorganise the information into a cleaner profile
                layout, add Save Changes and Sign Out, and use the shared
                visual style. After: the revised Profile screen presents
                personal information in aligned rows and makes both actions
                visible.
              </p>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 230px), 1fr))", gap: "18px", alignItems: "start" }}>
                <figure className="phase3-profile-figure">
                  <img src="/images/profile.png" alt="Earlier Profile design" style={{ width: "100%", maxWidth: "300px", display: "block", background: "#fff" }} />
                  <figcaption style={{ fontSize: "14px", marginTop: "8px" }}>Before · Earlier Profile design</figcaption>
                </figure>
                <figure className="phase3-profile-figure">
                  <img src="/images/profileNew.png" alt="Revised Profile design with Save Changes and Sign Out" style={{ width: "100%", maxWidth: "300px", display: "block", background: "#fff" }} />
                  <figcaption style={{ fontSize: "14px", marginTop: "8px" }}>After · Revised Profile design</figcaption>
                </figure>
              </div>
              <p style={{ margin: 0, fontSize: "14px", color: "#D9D0BC" }}>
                Evidence note: the supplied earlier Profile screenshot also
                displays a Sign Out button. These images therefore support
                the visual redesign comparison; use the actual pre-test
                screenshot if you need to demonstrate that Sign Out was
                initially absent.
              </p>

              <h4 style={{ margin: 0, fontSize: "18px" }}>Iteration 02 · Navigation and Location access</h4>
              <p style={{ margin: 0 }}>
                Before: the navigation screen focused mainly on the map and
                route information. Finding: Nur Alya suggested adding more
                navigation buttons and a direct Location shortcut so users
                would not need to move between screens to find it. Design
                change: make the Location control visible near the search
                area and provide clearer route actions. After: the revised
                navigation concept gives users a more direct way to access
                location and review route information.
              </p>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 260px), 1fr))", gap: "18px", alignItems: "start" }}>
                <figure className="phase3-navigation-figure">
                  <img src="/images/map.png" alt="Navigation screen with map and location control" style={{ width: "100%", display: "block", background: "#fff" }} />
                  <figcaption style={{ fontSize: "14px", marginTop: "8px" }}>After · Navigation with Location access</figcaption>
                </figure>
                <figure className="phase3-navigation-figure">
                  <img src="/images/HCI NAVG 1.png" alt="Food detail and navigation prototype screens" style={{ width: "100%", display: "block", background: "#fff" }} />
                  <figcaption style={{ fontSize: "14px", marginTop: "8px" }}>Revised food detail and navigation screens</figcaption>
                </figure>
              </div>

              <h4 style={{ margin: 0, fontSize: "18px" }}>Additional improvements</h4>
              <ul style={{ margin: 0, paddingLeft: "22px" }}>
                <li>Additional navigation options: make frequently used actions easier to discover while keeping the interface simple.</li>
                <li>FAQ / Help: provide a clear place where users can find answers or ask questions.</li>
                <li>Profile consistency: use consistent typography, spacing, alignment and button styling across screens.</li>
              </ul>
              <p style={{ margin: 0, fontSize: "14px", color: "#D9D0BC" }}>
                Keep the FAQ and additional menu items in this section only if
                they are present in the current revised prototype. Add their
                screenshots to make the implementation verifiable.
              </p>

              <h4 style={{ margin: 0, fontSize: "18px" }}>Design principles applied</h4>
              <ul style={{ margin: 0, paddingLeft: "22px" }}>
                <li><strong>Consistency and standards:</strong> align the Profile layout, typography, spacing and controls with the rest of the application.</li>
                <li><strong>Visibility of system actions:</strong> make Sign Out and Location easier to notice.</li>
                <li><strong>Recognition rather than recall:</strong> provide direct shortcuts so users do not have to remember where to find important actions.</li>
                <li><strong>Aesthetic and minimalist design:</strong> add useful options while avoiding unnecessary visual clutter.</li>
              </ul>

              <h4 style={{ margin: 0, fontSize: "18px" }}>Reflection · What did we learn?</h4>
              <p style={{ margin: 0, maxWidth: "800px" }}>
                The testing showed that a prototype can look simple and
                understandable to its designers but still leave important
                actions difficult to discover for first-time users. Feedback
                about Sign Out and Location reminded us to prioritise clear
                access to frequently used actions. The Profile comments also
                showed that visual consistency affects how professional and
                trustworthy the application feels. We learned to treat user
                feedback as evidence for iteration rather than relying only
                on our own design assumptions.
              </p>
              <div style={{ border: "1px solid #BD8F52", padding: "18px" }}>
                <p style={{ margin: "0 0 6px", fontWeight: 700 }}>Phase 3 endpoint</p>
                <p style={{ margin: 0 }}>
                  A revised prototype informed by feedback from five users,
                  with documented observations and design changes. The fifth
                  participant's lack of recorded feedback is kept transparent
                  in the findings.
                </p>
              </div>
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
