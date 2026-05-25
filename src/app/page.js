"use client";

import { useState, useEffect } from "react";

import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import AddLinkForm from "../components/AddLinkForm";
import LinkCard from "../components/LinkCard";

import { initialData } from "../data/initialData";

export default function Home() {

  // ================= STATES =================

  const [openSection, setOpenSection] =
    useState(null);

  const [search, setSearch] =
    useState("");

  const [dashboardData, setDashboardData] =
    useState(initialData);

  const [editData, setEditData] =
    useState(null);

  const [formData, setFormData] =
    useState({
      category: "LOP1",
      name: "",
      link: "",
      notes: "",
    });

  // ================= LOCAL STORAGE =================

  useEffect(() => {

    const saved =
      localStorage.getItem(
        "dashboardData"
      );

    if (saved) {
      setDashboardData(
        JSON.parse(saved)
      );
    }

  }, []);

  useEffect(() => {

    localStorage.setItem(
      "dashboardData",
      JSON.stringify(dashboardData)
    );

  }, [dashboardData]);

  // ================= AUTO OPEN SEARCHED SECTION =================

  useEffect(() => {

    if (!search) return;

    Object.keys(dashboardData).forEach(
      (section) => {

        const hasMatch =
          section
            .toLowerCase()
            .includes(
              search.toLowerCase()
            ) ||

          dashboardData[
            section
          ].some((item) =>
            item.name
              .toLowerCase()
              .includes(
                search.toLowerCase()
              )
          );

        if (hasMatch) {
          setOpenSection(section);
        }
      }
    );

  }, [search, dashboardData]);

  // ================= TOGGLE SECTION =================

  const toggleSection = (section) => {

    setOpenSection(
      openSection === section
        ? null
        : section
    );
  };

  // ================= HANDLE INPUT =================

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]:
        e.target.value,
    });
  };

  // ================= RESET FORM =================

  const resetForm = () => {

    setFormData({
      category: "LOP1",
      name: "",
      link: "",
      notes: "",
    });

    setEditData(null);
  };

  // ================= ADD LINK =================

  const addLink = () => {

    if (
      !formData.name ||
      !formData.link
    ) {
      alert(
        "Please fill all fields"
      );
      return;
    }

    const newLink = {
      id: Date.now(),
      name: formData.name,
      link: formData.link,
      notes: formData.notes,
      favorite: false,
    };

    setDashboardData({
      ...dashboardData,

      [formData.category]: [
        ...dashboardData[
          formData.category
        ],
        newLink,
      ],
    });

    resetForm();
  };

  // ================= DELETE LINK =================

  const deleteLink = (
    category,
    id
  ) => {

    const updated =
      dashboardData[
        category
      ].filter(
        (item) =>
          item.id !== id
      );

    setDashboardData({
      ...dashboardData,
      [category]: updated,
    });
  };

  // ================= COPY LINK =================

  const copyLink = (link) => {

    navigator.clipboard.writeText(
      link
    );

    alert("Link Copied");
  };

  // ================= FAVORITE =================

  const toggleFavorite = (
    category,
    id
  ) => {

    const updated =
      dashboardData[
        category
      ].map((item) =>
        item.id === id
          ? {
              ...item,
              favorite:
                !item.favorite,
            }
          : item
      );

    setDashboardData({
      ...dashboardData,
      [category]: updated,
    });
  };

  // ================= START EDIT =================

  const startEdit = (
    category,
    item
  ) => {

    setEditData({
      category,
      id: item.id,
    });

    setFormData({
      category,
      name: item.name,
      link: item.link,
      notes: item.notes,
    });

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // ================= UPDATE LINK =================

  const updateLink = () => {

    if (!editData) return;

    const updated =
      dashboardData[
        editData.category
      ].map((item) =>
        item.id === editData.id
          ? {
              ...item,
              name: formData.name,
              link: formData.link,
              notes: formData.notes,
            }
          : item
      );

    setDashboardData({
      ...dashboardData,

      [editData.category]:
        updated,
    });

    resetForm();
  };

  // ================= FILTER =================

  const filteredData = {};

  Object.keys(
    dashboardData
  ).forEach((section) => {

    filteredData[section] =
      dashboardData[
        section
      ].filter((item) =>
        item.name
          .toLowerCase()
          .includes(
            search.toLowerCase()
          )
      );
  });

  // ================= UI =================

  return (

    <main className="min-h-screen flex bg-[#020617] text-white">

      {/* SIDEBAR */}

      <Sidebar
        dashboardData={
          dashboardData
        }
        toggleSection={
          toggleSection
        }
      />

      {/* MAIN CONTENT */}

      <div className="flex-1 p-8 overflow-y-auto">

        {/* TOPBAR */}

        <Topbar
          search={search}
          setSearch={setSearch}
        />

        {/* ADD FORM */}

        <AddLinkForm
          formData={formData}
          handleChange={
            handleChange
          }
          addLink={addLink}
          editData={editData}
          updateLink={updateLink}
        />

        {/* SECTIONS */}

        <div className="space-y-8">

          {Object.keys(
            filteredData
          ).map((section) => {

            const isHighlighted =

              search && (

                section
                  .toLowerCase()
                  .includes(
                    search.toLowerCase()
                  ) ||

                filteredData[
                  section
                ].length > 0
              );

            return (

              <div
                id={section}
                key={section}
                className={`rounded-[30px] overflow-hidden border backdrop-blur-2xl shadow-lg transition-all duration-500 ${
                  isHighlighted
                    ? "border-cyan-400 bg-cyan-500/10 shadow-cyan-500/30 scale-[1.01]"
                    : "bg-white/5 border-white/10 shadow-cyan-500/5"
                }`}
              >

                {/* HEADER */}

                <button
                  onClick={() =>
                    toggleSection(
                      section
                    )
                  }
                  className="w-full flex justify-between items-center px-8 py-6 hover:bg-white/5 transition"
                >

                  <h2 className="text-3xl font-bold text-white tracking-wide">
                    {section}
                  </h2>

                  <div className="text-cyan-400 text-4xl font-light">
                    {openSection ===
                    section
                      ? "−"
                      : "+"}
                  </div>
                </button>

                {/* LINKS */}

                {openSection ===
                  section && (

                  <div className="p-8 grid gap-5">

                    {filteredData[
                      section
                    ].length ===
                    0 ? (

                      <div className="text-center py-10">

                        <p className="text-gray-400 text-lg">
                          No Links Found
                        </p>
                      </div>

                    ) : (

                      filteredData[
                        section
                      ]
                        .sort(
                          (a, b) =>
                            b.favorite -
                            a.favorite
                        )
                        .map((item) => (

                          <LinkCard
                            key={item.id}
                            item={item}
                            section={
                              section
                            }
                            deleteLink={
                              deleteLink
                            }
                            startEdit={
                              startEdit
                            }
                            toggleFavorite={
                              toggleFavorite
                            }
                            copyLink={
                              copyLink
                            }
                          />
                        ))
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </main>
  );
}