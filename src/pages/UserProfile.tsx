import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import QRCode from "react-qr-code";

const GOOGLE_SHEETS_WEB_APP_URL =
  "https://script.google.com/macros/s/AKfycbzZQsxN7uCuQtUJBlX1LKwnN0zZxq5xltvE1CmI7ITNOhUHdC3GYJM-YNQzL0COezta/exec";

const UserProfile = () => {
  const { userId } = useParams<{ userId: string }>();
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!userId) {
      setError("No user ID provided");
      setLoading(false);
      return;
    }

    fetch(GOOGLE_SHEETS_WEB_APP_URL)
      .then((res) => {
        if (!res.ok) throw new Error(`API response not ok (${res.status})`);
        return res.json();
      })
      .then((data) => {
        const foundUser = data.find(
          (u: any) => u["Record ID"]?.toString().slice(-4) === userId
        );
        if (!foundUser) {
          setError(`No registered user found with ID ending ${userId}`);
          setUser(null);
        } else {
          setUser(foundUser);
          setError(null);
        }
        setLoading(false);
      })
      .catch(() => {
        setError("Failed to fetch user data");
        setUser(null);
        setLoading(false);
      });
  }, [userId]);

  if (loading)
    return (
      <div className="text-center mt-20 font-agenor text-xl">
        Loading certificate...
      </div>
    );
  if (error)
    return (
      <div className="text-center mt-20 font-agenor text-xl">{error}</div>
    );

  const certificateUrl = `https://orangered-yak-976993.hostingersite.com/users/${user["Record ID"].slice(
    -4
  )}`;
  const issuedDate = new Date(user["Time Created"]).toLocaleDateString();
  const validUntil = new Date();
  validUntil.setFullYear(validUntil.getFullYear() + 1);
  const validUntilStr = validUntil.toLocaleDateString();

  const handleDownload = () => {
    const input = document.getElementById("certificate-wrapper");
    if (input) {
      html2canvas(input, { scale: 2, useCORS: true, allowTaint: false }).then(
        (canvas) => {
          const imgData = canvas.toDataURL("image/png");
          const pdf = new jsPDF({
            orientation: "landscape",
          });
          const imgProps = pdf.getImageProperties(imgData);
          const pdfWidth = pdf.internal.pageSize.getWidth();
          const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;
          pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
          pdf.save("certificate.pdf");
        }
      );
    }
  };

  return (
    <>
      <style>{`
        #certificate-wrapper {
          display: flex;
          justify-content: center;
          padding: 2px;
          background: #f8f8f8;
          font-family: 'Times New Roman', serif;
          margin-bottom: 30px;
        }
        #certificate-wrapper .cert-container {
          background: white;
          border: 12px solid #4CAF50;
          padding: 5vw;
          max-width: 95vw;
          width: 100%;
          box-shadow: 0 0 10px rgba(0,0,0,0.2);
          box-sizing: border-box;
          overflow-wrap: break-word;
          position: relative;
        }
        #certificate-wrapper .cert-header {
          text-align: center;
          border-bottom: 2px solid #4CAF50;
          padding-bottom: 10px;
          margin-bottom: 20px;
        }
        #certificate-wrapper .cert-header img {
          display: block;
          margin: 0 auto;
          max-height: 60px;
        }
        #certificate-wrapper .cert-title {
          font-size: 28px;
          font-weight: bold;
          color: #4CAF50;
          margin-top: 10px;
        }
        #certificate-wrapper .cert-content {
          text-align: center;
          margin-top: 20px;
        }
        #certificate-wrapper .cert-company {
          font-size: 26px;
          font-weight: bold;
          margin: 15px 0;
        }
        #certificate-wrapper .cert-details {
          font-size: 16px;
          margin: 10px 0;
          text-align: center;
        }
        #certificate-wrapper .cert-footer {
          margin-top: 20px;
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          flex-wrap: wrap;
          gap: 15px;
        }
        #certificate-wrapper .cert-signature {
          text-align: center;
          flex: 1 1 150px;
        }
        #certificate-wrapper .cert-signature img {
          height: 100px;
        }
        #certificate-wrapper .cert-signature .name {
          font-weight: bold;
          margin-top: 5px;
        }
        #certificate-wrapper .cert-qr {
          text-align: center;
          flex: 1 1 150px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 5px;
        }
        #certificate-wrapper .cert-qr svg {
          height: 80px;
          width: 80px;
          cursor: pointer;
          transition: transform 0.3s ease;
        }
        #certificate-wrapper .cert-qr svg:hover {
          transform: scale(1.1);
        }
        #certificate-wrapper .qr-id {
          font-size: 12px;
          font-weight: bold;
          color: #333;
        }
        .verified-header {
          text-align: center;
          margin-bottom: 18px;
          animation: fadeInDown 1s ease forwards;
        }
        .verified-title {
          font-size: 2.5rem;
          font-weight: 900;
          color: #41c04e;
          display: inline-flex;
          align-items: center;
          gap: 15px;
          letter-spacing: 1.2px;
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          text-shadow: 0 0 6px #41c04e88;
        }
        .animated-tick {
          width: 40px;
          height: 40px;
          stroke: #41c04e;
          stroke-width: 4;
          stroke-linejoin: round;
          stroke-linecap: round;
          fill: none;
          stroke-dasharray: 50;
          stroke-dashoffset: 50;
          animation: tickAnim 0.8s ease forwards 0.3s;
        }
        @keyframes tickAnim {
          to {
            stroke-dashoffset: 0;
          }
        }
        .verified-subtitle {
          font-size: 1.1rem;
          margin-top: 6px;
          color: #317a28;
          font-weight: 600;
          font-style: italic;
          font-family: 'Georgia', serif;
          user-select: none;
          animation: fadeIn 1.3s ease forwards 1.1s;
        }
        .download-btn {
          display: block;
          margin: 25px auto 40px auto;
          padding: 12px 32px;
          font-size: 1.1rem;
          font-weight: 700;
          border-radius: 8px;
          border: none;
          background: #4caf50;
          color: white;
          cursor: pointer;
          box-shadow: 0 4px 10px #4caf5024;
          transition: background-color 0.3s ease, box-shadow 0.3s ease;
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        }
        .download-btn:hover {
          background: #388e3c;
          box-shadow: 0 6px 15px #388e3c77;
        }
        @keyframes fadeInDown {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes fadeIn {
          from {opacity: 0;}
          to {opacity: 1;}
        }
        @media (max-width: 600px) {
          #certificate-wrapper .cert-footer {
            flex-direction: column;
            align-items: center;
            gap: 25px;
          }
          .verified-title {
            font-size: 2rem;
          }
          .download-btn {
            width: 90%;
            font-size: 1rem;
            padding: 10px 0;
          }
        }
        html, body {
          margin: 0;
          padding: 0;
          overflow-x: hidden;
        }
      `}</style>

      <div className="verified-header">
        <div className="verified-title" aria-label="Certificate Verified">
          <svg
            className="animated-tick"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <polyline points="20 6 9 17 4 12" />
          </svg>
          Certified and Verified with Pride
        </div>
        <div className="verified-subtitle">
          Congratulations! This green building&apos;s credentials are verified and official.
        </div>
      </div>

      <button
        className="download-btn"
        onClick={handleDownload}
        aria-label="Download Certificate as PDF"
      >
        Download Certificate
      </button>

      <div id="certificate-wrapper" role="region" aria-label="Certificate Content">
        <div className="cert-container">
          <div className="cert-header">
            <img
              src="/images/gp.png"
              alt="Certification Logo"
              width={300}
              height="auto"
              loading="lazy"
              style={{ display: "block", margin: "0 auto", maxHeight: 60 }}
            />
            <div className="cert-title">Green Building Certification</div>
          </div>
          <div className="cert-content">
            <p>This is to certify that</p>
            <div className="cert-company">
              {user["Operating Name"] || user["Legal Name"]}
            </div>
            <p>
              has successfully met the standards for sustainable and eco-friendly building
              practices and is hereby awarded the
            </p>
            <p>
              <strong>Green Positive Certification</strong>
            </p>
          </div>
          <div className="cert-details">
            <p>
              Certificate ID: <strong>{user["Record ID"]}</strong>
            </p>
            <p>
              Issue Date: <strong>{issuedDate}</strong> &nbsp;|&nbsp; Valid Until:{" "}
              <strong>{validUntilStr}</strong>
            </p>
          </div>
          <div className="cert-footer">
            <div className="cert-signature">
              <img
                src="/images/signature.jpg"
                alt="Signature of Certification Authority"
                loading="lazy"
                style={{ maxHeight: 100, display: "block", margin: "0 auto" }}
              />
              <div className="name">Deepwoods Green Initiatives Pvt. Ltd.</div>
              <div className="title">Certification Authority</div>
            </div>
            <div className="cert-qr" aria-label="QR Code">
              <QRCode value={certificateUrl} size={150} />
              <div className="qr-id">Scan this QR</div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default UserProfile;
