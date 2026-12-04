import React, { useState, useEffect } from "react";
import receiptImg from "../Assets/LOGIN-RECEIPT-ORGANIZER.png";
import pagekeeperImg from "../Assets/PageKeeper-Home.png";
import pagekeeperaboutImg from "../Assets/PageKeeper-About.png";
import pagekeeperaddImg from "../Assets/PageKeeper-Add.png";
import circlesaver from "../Assets/circlesaver-home-desktop.png";
import circlesaverproductsImg from "../Assets/CS-Mobile-Products.jpg";
import bioradImg from "../Assets/Bio-Rad-Page1.png";
import biorad2Img from "../Assets/Bio-Rad-Page2.png";
import biorad3Img from "../Assets/Bio-Rad-Page3.png";
import coolspothomedesktopImg from "../Assets/coolspot-desktop-home.png";
import coolspothomeImg from "../Assets/coolspot-home.jpg";
import AddReceipt from "../Assets/AddReceipt.png";
import listofstores2 from "../Assets/listofstores2.png";

const projects = [
  {
    num: "01",
    title: "Favorite Links App",
    desc: "A React application for organizing and managing links. Built with reusable components and interactive functionality, debugging, and problem-solving.",
    tags: ["React", "JavaScript"],
    github: null,
    images: [pagekeeperImg, pagekeeperaddImg, pagekeeperaboutImg],
    live: "https://ar-bookmark-app.netlify.app",
  },
  {
    num: "02",
    title: "Circle Saver",
    desc: "An e-commerce application built from the ground up, featuring product listings, shopping cart functionality, and an interactive shopping experience.",
    tags: ["E-commerce", "JavaScript", "CSS", "Full Stack"],
    github: "https://github.com/citygirlsf/circle-saver.git",
    images: [circlesaver, circlesaverproductsImg],
    live: null,
  },
  {
    num: "03",
    title: "Bio-Rad",
    desc: "Web development work supporting an enterprise life sciences website. Developed and maintained responsive pages, optimized content and images, and resolved broken links, buttons, and layout issues.",
    tags: ["HTML5", "CSS3", "JavaScript", "Responsive", "Enterprise"],
    github: null,
    images: [bioradImg, biorad2Img, biorad3Img],
    live: null,
  },
  {
    num: "04",
    title: "Cool Spot Shop",
    desc: "A responsive website for a frozen yogurt business, built with HTML, CSS, and JavaScript with a focus on mobile-friendly layouts and interactive functionality.",
    tags: ["HTML5", "CSS3", "JavaScript", "Responsive"],
    github: null,
    images: [coolspothomedesktopImg, coolspothomeImg],
    live: "https://coolspotshop.com",
  },
  {
    num: "05",
    title: "Receipt Organizer",
    desc: "A receipt organizer I built with React, TypeScript, and Tailwind CSS. Users sign up and log in, save receipts with photos into folders by store, and see their monthly spending. The data lives in a Supabase Postgres database with row-level security, so each user sees only their own receipts.",
    tags: ["React", "TypeScript", "PostgreSQL"],
    github: null,
    images: [receiptImg, AddReceipt, listofstores2],
    live: "https://receipt-app-ar.netlify.app/",
  },
];

export default function Projects() {
  const [hovered, setHovered] = useState(null);
  const [lightboxSrc, setLightboxSrc] = useState(null);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setLightboxSrc(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <section
      id="projects"
      style={{ maxWidth: "1100px", margin: "0 auto", padding: "0 3rem 6rem" }}
    >
      <div
        style={{
          fontSize: "0.75rem",
          textTransform: "uppercase",
          letterSpacing: "0.18em",
          color: "#a11184",
          marginBottom: "1rem",
        }}
      >
        Selected Work
      </div>
      <h2
        style={{
          fontFamily: "monospace",
          fontWeight: 800,
          fontSize: "clamp(2rem, 4vw, 3rem)",
          letterSpacing: "-0.03em",
          lineHeight: 1.1,
          marginBottom: "2.5rem",
        }}
      >
        Projects
      </h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: "1.25rem",
        }}
      >
        {projects.map((p) => (
          <div
            key={p.num}
            onMouseEnter={() => setHovered(p.num)}
            onMouseLeave={() => setHovered(null)}
            style={{
              background: "#111",
              border: `1px solid ${hovered === p.num ? "#2a2a2a" : "#1a1a1a"}`,
              borderRadius: "20px",
              padding: "2rem",
              transition: "border-color 0.2s, transform 0.2s",
              transform:
                hovered === p.num ? "translateY(-5px)" : "translateY(0)",
              position: "relative",
              overflow: "hidden",
            }}
          >
            {p.images && (
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr",
                  gap: "0.75rem",
                  marginBottom: "1.25rem",
                }}
              >
                {p.images.map((src, i) => (
                  <img
                    key={i}
                    src={src}
                    alt={`${p.title} screenshot ${i + 1}`}
                    onClick={() => setLightboxSrc(src)}
                    style={{
                      width: "100%",
                      height: "auto",
                      borderRadius: "12px",
                      border: "1px solid #1a1a1a",
                      display: "block",
                      cursor: "zoom-in",
                    }}
                  />
                ))}
              </div>
            )}

            {/* Top accent bar */}
            <div
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                height: "3px",
                background: "#a11184",
                transform: `scaleX(${hovered === p.num ? 1 : 0})`,
                transformOrigin: "left",
                transition: "transform 0.35s ease",
              }}
            />

            <div
              style={{
                fontFamily: "monospace",
                fontSize: "0.75rem",
                color: "#a11184",
                fontWeight: 700,
                letterSpacing: "0.1em",
                marginBottom: "1rem",
              }}
            >
              {p.num}
            </div>

            <h3
              style={{
                fontFamily: "monospace",
                fontSize: "1.35rem",
                fontWeight: 700,
                lineHeight: 1.2,
                marginBottom: "0.75rem",
              }}
            >
              {p.title}
            </h3>

            <p
              style={{
                fontSize: "0.9rem",
                color: "#777",
                lineHeight: 1.75,
                fontWeight: 300,
              }}
            >
              {p.desc}
            </p>

            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "0.5rem",
                marginTop: "1.25rem",
              }}
            >
              {p.tags.map((t) => (
                <span
                  key={t}
                  style={{
                    fontSize: "0.72rem",
                    padding: "0.25rem 0.7rem",
                    borderRadius: "100px",
                    background: "#161616",
                    color: "#666",
                    border: "1px solid #222",
                  }}
                >
                  {t}
                </span>
              ))}
            </div>

            <div
              style={{ display: "flex", gap: "1.25rem", marginTop: "1.5rem" }}
            >
              {p.github && (
                <a
                  href={p.github}
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    fontSize: "0.82rem",
                    color: "#888",
                    transition: "color 0.2s",
                  }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.color = "#a11184")
                  }
                  onMouseLeave={(e) => (e.currentTarget.style.color = "#888")}
                >
                  GitHub ↗
                </a>
              )}
              {p.live && (
                <a
                  href={p.live}
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    fontSize: "0.82rem",
                    color: "#a11184",
                    transition: "color 0.2s",
                  }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.color = "#ffcf00")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.color = "#a11184")
                  }
                >
                  Live Site ↗
                </a>
              )}
            </div>
          </div>
        ))}
      </div>

      {lightboxSrc && (
        <div
          onClick={() => setLightboxSrc(null)}
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0, 0, 0, 0.9)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "2rem",
            zIndex: 1000,
            cursor: "zoom-out",
          }}
        >
          <img
            src={lightboxSrc}
            alt="Expanded screenshot"
            style={{
              maxWidth: "100%",
              maxHeight: "100%",
              objectFit: "contain",
              borderRadius: "12px",
            }}
          />
        </div>
      )}
    </section>
  );
}
