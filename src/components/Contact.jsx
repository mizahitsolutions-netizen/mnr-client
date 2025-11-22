import React, { useState } from "react";
import { Phone, Mail, MapPin } from "lucide-react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";

import { db } from "../firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { useTranslation } from "react-i18next";

// Custom marker icon
const customIcon = new L.Icon({
  iconUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

export default function Contact() {
  const { t } = useTranslation();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [statusMessage, setStatusMessage] = useState(null);

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validate = () => {
    const { name, email, message } = formData;
    if (!name?.trim()) return t("contactSection.errors.nameRequired");
    if (!email?.trim()) return t("contactSection.errors.emailRequired");
    if (!message?.trim()) return t("contactSection.errors.messageRequired");
    return null;
  };

  const handleSubmit = async (e) => {
    e?.preventDefault?.();
    const error = validate();
    if (error) {
      setStatusMessage({ type: "error", text: error });
      return;
    }

    setLoading(true);
    setStatusMessage(null);

    try {
      await addDoc(collection(db, "contactMessages"), {
        name: formData.name.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim() || null,
        message: formData.message.trim(),
        createdAt: serverTimestamp(),
      });

      setStatusMessage({
        type: "success",
        text: t("contactSection.status.success"),
      });
      setFormData({ name: "", email: "", phone: "", message: "" });
    } catch (err) {
      console.error("Firestore error:", err);
      setStatusMessage({
        type: "error",
        text: t("contactSection.status.error"),
      });
    } finally {
      setLoading(false);
    }
  };

  const position = [9.439669346508023, 77.54865936290146];

  return (
    <section id="contact" className="py-16 md:py-20 bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            {t("contactSection.heading")}
          </h2>
          <p className="text-lg md:text-xl text-gray-300">
            {t("contactSection.subheading")}
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 md:gap-12">
          {/* Left: Info + Map */}
          <div className="space-y-6">
            <div>
              <h3 className="text-xl md:text-2xl font-bold mb-4 md:mb-6">
                {t("contactSection.infoTitle")}
              </h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3 md:gap-4">
                  <Phone className="w-5 h-5 md:w-6 md:h-6 text-orange-600 mt-1 flex-shrink-0" />
                  <div>
                    <div className="font-semibold text-sm md:text-base">
                      {t("contactSection.labels.phone")}
                    </div>
                    <div className="text-sm md:text-base text-gray-300">
                      +91 93425 30214
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3 md:gap-4">
                  <Mail className="w-5 h-5 md:w-6 md:h-6 text-orange-600 mt-1 flex-shrink-0" />
                  <div>
                    <div className="font-semibold text-sm md:text-base">
                      {t("contactSection.labels.email")}
                    </div>
                    <div className="text-sm md:text-base text-gray-300">
                      info@mnrbuilders.in
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3 md:gap-4">
                  <MapPin className="w-5 h-5 md:w-6 md:h-6 text-orange-600 mt-1 flex-shrink-0" />
                  <div>
                    <div className="font-semibold text-sm md:text-base">
                      {t("contactSection.labels.address")}
                    </div>
                    <div className="text-sm md:text-base text-gray-300">
                      299, Mukil Vannam St, Thoppupatti, Rajapalayam,
                      Chettikulam, Tamil Nadu 626117
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Map */}
            <div className="mt-8 md:mt-10 w-full flex justify-center">
              <div className="w-full md:w-3/4 lg:w-2/3 h-[350px] rounded-2xl overflow-hidden shadow-lg border border-gray-800">
                <MapContainer
                  center={position}
                  zoom={15}
                  className="w-full h-full z-0"
                  style={{ borderRadius: "1rem" }}
                >
                  <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
                  <Marker icon={customIcon} position={position}>
                    <Popup>{t("contactSection.mapPopup")}</Popup>
                  </Marker>
                </MapContainer>
              </div>
            </div>
          </div>

          {/* Right: Form */}
          <div>
            <form className="space-y-4" onSubmit={handleSubmit}>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                placeholder={t("contactSection.fields.namePlaceholder")}
                className="w-full px-4 py-3 rounded-lg bg-gray-800 border border-gray-700 text-white placeholder-gray-400 focus:outline-none focus:border-orange-600 text-sm md:text-base"
              />
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                placeholder={t("contactSection.fields.emailPlaceholder")}
                className="w-full px-4 py-3 rounded-lg bg-gray-800 border border-gray-700 text-white placeholder-gray-400 focus:outline-none focus:border-orange-600 text-sm md:text-base"
              />
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                placeholder={t("contactSection.fields.phonePlaceholder")}
                className="w-full px-4 py-3 rounded-lg bg-gray-800 border border-gray-700 text-white placeholder-gray-400 focus:outline-none focus:border-orange-600 text-sm md:text-base"
              />
              <textarea
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                placeholder={t("contactSection.fields.messagePlaceholder")}
                rows="4"
                className="w-full px-4 py-3 rounded-lg bg-gray-800 border border-gray-700 text-white placeholder-gray-400 focus:outline-none focus:border-orange-600 text-sm md:text-base"
              />
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-orange-600 hover:bg-orange-700 text-white px-6 py-3 rounded-lg font-semibold transition text-sm md:text-base disabled:opacity-60"
              >
                {loading
                  ? t("contactSection.buttons.sending")
                  : t("contactSection.buttons.send")}
              </button>

              {statusMessage && (
                <div
                  className={`pt-2 text-sm ${
                    statusMessage.type === "error"
                      ? "text-red-400"
                      : "text-green-400"
                  }`}
                >
                  {statusMessage.text}
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
