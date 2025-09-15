import React from "react";

function Footer() {
  return (
    <>
      <footer className="flex justify-center text-center w-full p-12 bg-black-700 text-center text-white dark:bg-neutral-900 .sticky .bottom-0">
        <div className="container">
          <div className="flex flex-row justify-around">
            <h3 className="text-lg font-bold">
              Copyright © {new Date().getFullYear()}. All rights are reserved
            </h3>
          </div>
        </div>
      </footer>
    </>
  );
}

export default Footer;
