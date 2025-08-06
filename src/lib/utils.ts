import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"
import { APP_BROWSER_STORAGE_KEY, APP_ENC_DEC_KEY } from "./config"
import * as CryptoJS from "crypto-js"
import { DecryptedResponse, FileExtension, RTKApiResponse } from "../types/common"
import moment from "moment";
import { toast } from "react-toastify"
import i18n from "../translations/i18n"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function getRememberMeUser() {
  if (localStorage.getItem(`${APP_BROWSER_STORAGE_KEY}`) && JSON.parse(localStorage.getItem(`${APP_BROWSER_STORAGE_KEY}`)).rememberMe == true) {
    return true
  } else {
    return false
  }
}

export function setRememberMeUser(rememberMe: boolean) {
  localStorage.setItem(`${APP_BROWSER_STORAGE_KEY}`, JSON.stringify({
    rememberMe: rememberMe
  }))
}

// used to dispatch reducer actions after delay
export const dispatchWithDelay = (dispatch, action, payload: any, delay: number = 500) => {
  const timer = setTimeout(() => {
    dispatch(action(payload));
  }, delay);

  return () => clearTimeout(timer);  // Return a function to clear the timeout if needed
};

// encryption and decryption methods
export const CryptoJSAesJson = {
  /**
   * Encrypt any value
   * @param {*} value
   * @param {string} password
   * @return {string}
   */
  encrypt: function (value) {
    return CryptoJS.AES.encrypt(
      JSON.stringify(value),
      `${APP_ENC_DEC_KEY}`,
      { format: CryptoJSAesJson }
    ).toString();
  },
  /**
   * Decrypt a previously encrypted value
   * @param {string} jsonStr
   * @param {string} password
   * @return {*}
   */
  decrypt: function (jsonStr) {
    if (jsonStr != undefined && jsonStr != null) {
      return JSON.parse(
        CryptoJS.AES.decrypt(jsonStr, `${APP_ENC_DEC_KEY}`, {
          format: CryptoJSAesJson,
        }).toString(CryptoJS.enc.Utf8)
      );
    }
  },
  /**
   * Stringify cryptojs data
   * @param {Object} cipherParams
   * @return {string}
   */
  stringify: function (cipherParams) {
    var j = { ct: cipherParams.ciphertext.toString(CryptoJS.enc.Base64), iv: "", s: "" };
    if (cipherParams.iv) j.iv = cipherParams.iv.toString();
    if (cipherParams.salt) j.s = cipherParams.salt.toString();
    return JSON.stringify(j).replace(/\s/g, "");
  },
  /**
   * Parse cryptojs data
   * @param {string} jsonStr
   * @return {*}
   */
  parse: function (jsonStr) {
    var j = JSON.parse(jsonStr);
    var cipherParams = CryptoJS.lib.CipherParams.create({
      ciphertext: CryptoJS.enc.Base64.parse(j.ct),
    });
    if (j.iv) cipherParams.iv = CryptoJS.enc.Hex.parse(j.iv);
    if (j.s) cipherParams.salt = CryptoJS.enc.Hex.parse(j.s);
    return cipherParams;
  },
};

// export function decResHelper(response: RTKApiResponse, isNotDataAsParent?: boolean) {
//   // here isNotDataAsParent is a little customization needed to be added when applying decryption on page at RTK Query or mutation hooks data
//   // because the response format changes using hook of mutation and at api slice
//   try {
//     let decryptedResponse = CryptoJSAesJson.decrypt(JSON.stringify(isNotDataAsParent ? response : response?.data))
//     decryptedResponse = JSON.parse(decryptedResponse)
//     return decryptedResponse as DecryptedResponse
//   } catch (err) {
//     console.log(err, "ERROR");
//   }
// }

export function decResHelper(response: RTKApiResponse) {
  // here isNotDataAsParent is a little customization needed to be added when applying decryption on page at RTK Query or mutation hooks data
  // because the response format changes using hook of mutation and at api slice
  try {
    let decryptedResponse = CryptoJSAesJson.decrypt(JSON.stringify(response))
    decryptedResponse = JSON.parse(decryptedResponse)
    return decryptedResponse as DecryptedResponse
  } catch (err) {
    console.log(err, "ERROR");
  }
}

export function firstLetterCapital(letter: string) {
  if (letter != undefined && letter != null && letter != "") {
    return letter.charAt(0).toUpperCase() + letter.slice(1);
  }
}

export function showCatchError(error) {
  if (error?.status === "FETCH_ERROR") {
    toast.error(`${error?.error}` || i18n.t("error_something_went_wrong"));
  } else if (error?.data?.message) {
    toast.error(`${error?.data?.message?.toString()}`);
  } else {
    toast.error(i18n.t("error_something_went_wrong"));
  }

  return error;
}

export function generateFinancialYears(years: number) {
  const currentDate = new Date();
  const currentYear = currentDate.getFullYear();
  const currentMonth = currentDate.getMonth() + 1; // getMonth is 0-based

  // If the current date is before April, the financial year belongs to the previous year.
  const startYear = currentMonth < 4 ? currentYear - 1 : currentYear;

  const financialYears = [];

  for (let i = 0; i < years; i++) {
    const year1 = startYear - i;
    const year2 = year1 + 1;
    financialYears.push(`${year1}-${year2}`);
  }

  return financialYears as string[];
}

// Day, Month, Year converted
type DateFormat = "DD" | "dd" | "MM" | "mm" | "YYYY" | "yyyy" | "DD/MM/YYYY" | "dd/mm/yyyy" | "DD/MM/YYYY on hh:mm a"

export function transformDate(date: number, format: DateFormat = "DD/MM/YYYY") {
  if (!date) false
  return moment.unix(date).format(format)
}

export async function saveFile(response: Blob, filename = 'file', extension: FileExtension) {
  if (!(response instanceof Blob)) {
    console.error("Provided response is not a valid Blob");
    return;
  }

  try {
    // Create a URL for the Blob
    const url = URL.createObjectURL(response);

    // Create a temporary anchor element for the download action
    const a = document.createElement('a');
    a.href = url;
    a.download = `${filename}.${extension}`;

    // Append the anchor to the body, trigger a click to start the download
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);

    // Revoke the Blob URL after the download to free up memory
    URL.revokeObjectURL(url);
  } catch (error) {
    toast.error(i18n.t("error_something_went_wrong"));
  }
}

export function dataURLtoFile(dataurl, filename) {
  try {
    if (!dataurl.includes(',')) {
      throw new Error('Invalid base64 format');
    }

    // Extract metadata and base64 data
    const [header, base64] = dataurl.split(',');

    // Validate MIME type
    const mimeMatch = header.match(/:(.*?);/);
    if (!mimeMatch) {
      throw new Error('Invalid MIME type');
    }
    const mime = mimeMatch[1];

    // Decode base64 (handling large data safely)
    const byteCharacters = atob(base64);
    const byteNumbers = new Array(byteCharacters.length);
    for (let i = 0; i < byteCharacters.length; i++) {
      byteNumbers[i] = byteCharacters.charCodeAt(i);
    }
    const byteArray = new Uint8Array(byteNumbers);

    // Create and return the file object
    return new File([byteArray], filename, { type: mime });
  } catch (error) {
    console.error('Error converting base64 to file:', error);
    return null; // or throw error
  }
}

export const capitalize = (str: string) =>
  str.charAt(0).toUpperCase() + str.slice(1);



