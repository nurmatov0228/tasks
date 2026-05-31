import { useEffect, useState } from "react";
import type { Feedback } from "../../../../lib/api/feedbacks.api";
import Loader from "../../../../components/common/Loader";
import {
  getMemberByTelegramId,
  type MemberData,
} from "../../../../lib/api/member.api";

type FeedbackModalProps = {
  feedback: Feedback;
  onClose: () => void;
};

const API_URL = import.meta.env.VITE_API_URL as string;
console.log("[ENV] API_URL:", API_URL);

/* ======================
   Helpers
====================== */
function resolveImgUrl(img: string) {
  if (!img) return "";

  const url = img.startsWith("http") ? img : `${API_URL}${img}`;
  console.log("[IMG] resolve:", { img, url });

  return url;
}

export default function FeedbackModal({ feedback, onClose }: FeedbackModalProps) {
  const [user, setUser] = useState<MemberData | null>(null);
  const [loading, setLoading] = useState(true);

  // image preview
  const [previewImg, setPreviewImg] = useState<string | null>(null);

  // Debug: feedback data
  useEffect(() => {
    console.log("[FEEDBACK] received:", feedback);
    console.log("[FEEDBACK] imageUrls:", feedback?.imageUrls);
  }, [feedback]);

  useEffect(() => {
    async function fetchUser() {
      try {
        setLoading(true);
        console.log("[USER] fetching by telegramId:", feedback.telegramId);

        const res = await getMemberByTelegramId(feedback.telegramId);

        console.log("[USER] fetched:", res);
        setUser(res);
      } catch (e) {
        console.error("[USER] Failed to load member", e);
      } finally {
        setLoading(false);
      }
    }

    fetchUser();
  }, [feedback.telegramId]);

  const statusColor =
    user?.memberStatus === "Active"
      ? "text-green-400"
      : user?.memberStatus === "Blocked"
      ? "text-red-400"
      : "text-gray-400";

  return (
    <>
      {/* ================= Modal ================= */}
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
        <div className="bg-slate-900 rounded-xl p-6 w-full max-w-lg shadow-xl border border-slate-800">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-white">Feedback Details</h2>

            <button
              onClick={onClose}
              className="h-9 w-9 rounded-lg bg-slate-800 hover:bg-slate-700 text-gray-300 hover:text-white transition flex items-center justify-center"
            >
              ✕
            </button>
          </div>

          {loading ? (
            <div className="py-10 flex justify-center">
              <Loader size="md" />
            </div>
          ) : !user ? (
            <p className="text-red-400">User not found</p>
          ) : (
            <div className="space-y-2 text-gray-300">
              <p>
                <span className="text-gray-400">Name:</span> {user.fullName}
              </p>
              <p>
                <span className="text-gray-400">Phone:</span> {user.phone}
              </p>
              <p>
              <span className="text-gray-400">Telegram:</span>{" "}
              {user.telegramUsername && (
                <a
                  href={`https://t.me/${user.telegramUsername}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-400 hover:text-blue-300 underline"
                >
                  @{user.telegramUsername}
                </a>
              )}
            </p>
              <p>
                <span className="text-gray-400">Member Status:</span>{" "}
                <span className={statusColor}>{user.memberStatus}</span>
              </p>

              <hr className="border-slate-700 my-3" />

              <p>
                <span className="text-gray-400">Branch:</span> {feedback.branch}
              </p>
              <p>
                <span className="text-gray-400">Type:</span> {feedback.type}
              </p>
              <p className="break-words">
                <span className="text-gray-400">Message:</span>{" "}
                {feedback.message}
              </p>
              <p>
                <span className="text-gray-400">Created:</span>{" "}
                {new Date(feedback.createdAt).toLocaleString("en-US", {
                  hour12: false,
                })}
              </p>

              {/* ================= Images ================= */}
              {feedback.imageUrls?.length > 0 && (
                <div className="pt-3">
                  <p className="text-gray-400 mb-2">Images:</p>

                  <div className="grid grid-cols-3 gap-2">
                    {feedback.imageUrls.map((img) => (
                      <button
                        key={img}
                        type="button"
                        onClick={() => {
                          console.log("[IMG] clicked:", img);
                          console.log("[IMG] clicked final url:", resolveImgUrl(img));
                          setPreviewImg(img);
                        }}
                        className="relative group"
                      >
                        <img
                          src={resolveImgUrl(img)}
                          alt="feedback"
                          className="
                            w-full h-24 object-cover rounded-lg
                            border border-slate-700
                            group-hover:border-indigo-500
                            transition
                          "
                          loading="lazy"
                        />
                        <div
                          className="
                            absolute inset-0 bg-black/0 group-hover:bg-black/30
                            flex items-center justify-center
                            opacity-0 group-hover:opacity-100
                            transition
                          "
                        >
                          <span className="text-white text-sm">View</span>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          <button
            onClick={onClose}
            className="mt-6 w-full py-2 bg-red-600 hover:bg-red-500 text-white rounded-lg transition"
          >
            Close
          </button>
        </div>
      </div>

      {/* ================= Image Preview ================= */}
      {previewImg && (
        <div
          className="fixed inset-0 bg-black/90 z-[60] flex items-center justify-center p-4"
          onClick={() => {
            console.log("[IMG] preview closed");
            setPreviewImg(null);
          }}
        >

          <img
            src={resolveImgUrl(previewImg)}
            alt="preview"
            className="max-h-[90vh] max-w-[90vw] rounded-lg shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          />

          <button
            onClick={() => {
              console.log("[IMG] preview close button");
              setPreviewImg(null);
            }}
            className="
              absolute top-6 right-6
              h-10 w-10 rounded-full
              bg-black/60 hover:bg-black/80
              text-white text-xl
              flex items-center justify-center
            "
          >
            ✕
          </button>
        </div>
      )}
    </>
  );
}
