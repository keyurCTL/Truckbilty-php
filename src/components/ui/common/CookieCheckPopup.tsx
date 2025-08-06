import { useEffect, useState } from "react";

const CookieCheckPopup = () => {
  const [isCookieBlocked, setIsCookieBlocked] = useState(false);
  const [isThirdPartyBlocked, setIsThirdPartyBlocked] = useState(false);

  // Check first-party cookies
  const checkFirstPartyCookies = () => {
    try {
      document.cookie = "first_party_test=1; path=/";
      const isBlocked = document.cookie.indexOf("first_party_test") === -1;
      document.cookie = "first_party_test=; path=/; expires=Thu, 01 Jan 1970 00:00:00 UTC";
      return isBlocked;
    } catch {
      return true;
    }
  };

  // Check third-party cookies using the Storage Access API
  const checkThirdPartyCookies = async () => {
    if (!document.hasStorageAccess) {
      return false; // If not supported, assume no third-party cookie blocking
    }
    try {
      const access = await document.hasStorageAccess();
      return !access;
    } catch {
      return true;
    }
  };

  useEffect(() => {
    const runChecks = async () => {
      const isFirstPartyBlocked = checkFirstPartyCookies();
      const isThirdPartyBlocked = await checkThirdPartyCookies();

      setIsCookieBlocked(isFirstPartyBlocked);
      setIsThirdPartyBlocked(isThirdPartyBlocked);
    };

    runChecks();
  }, []);

  return (
    <div>
      {isCookieBlocked && (
        <div className="fixed bottom-5 right-5 bg-red-500 text-white p-4 rounded shadow-lg">
          <p>First-party cookies are blocked. Please enable them for the best experience.</p>
          <button onClick={() => setIsCookieBlocked(false)} className="bg-white text-red-500 px-3 py-1 rounded mt-2">
            Close
          </button>
        </div>
      )}

      {isThirdPartyBlocked && (
        <div className="fixed bottom-16 right-5 bg-yellow-500 text-white p-4 rounded shadow-lg">
          <p>Third-party cookies are blocked. Some external content may not work correctly.</p>
          <button onClick={() => setIsThirdPartyBlocked(false)} className="bg-white text-yellow-500 px-3 py-1 rounded mt-2">
            Close
          </button>
        </div>
      )}
    </div>
  );
};

export default CookieCheckPopup;
