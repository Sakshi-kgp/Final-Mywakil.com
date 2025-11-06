import React from 'react';
import { Link } from 'react-router-dom';

function Box1() {
  return (
    <div className="mt-4 flex flex-col justify-center items-center  md:flex-row gap-10 ">
      <div className="flex-1 bg-[#B8D2FC] p-6 rounded-2xl shadow-md max-w-sm min-h-[300px] flex flex-col justify-between transform transition-transform hover:scale-105 duration-300">
        <div>
          <img className="w-10 h-10 mb-3" src="video-camera.png" alt="Video consultation icon" />
          <h1 className="text-2xl font-semibold text-gray-900 mb-1">Urgent Online Consultation</h1>
          <p className="text-gray-800 mb-4">
            <b>Facing an urgent legal issue?</b><br />
            Consult a lawyer or get your documents reviewed securely from home.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3 w-full">
          <Link to="/consultation" className="w-full sm:w-auto">
            <button className="w-full sm:w-auto bg-blue-700 hover:bg-blue-800 text-white font-medium py-2 px-5 rounded-md shadow transition duration-200">
              Online Law Consultation
            </button>
          </Link>
          <Link to="/asklawyer" className="w-full sm:w-auto">
            <button className="w-full sm:w-auto bg-white hover:bg-gray-100 text-gray-900 border border-gray-300 font-medium py-2 px-5 rounded-md shadow transition duration-200">
              Document Review & Consultation
            </button>
          </Link>
        </div>
      </div>

      <div className="flex-1 bg-[#B8D2FC] p-6 rounded-2xl shadow-md max-w-sm min-h-[300px] flex flex-col justify-between transform transition-transform hover:scale-105 duration-300">
        <div>
          <img className="w-10 h-10 mb-3" src="convert.png" alt="Document icon" />
          <h1 className="text-2xl font-semibold text-gray-900 mb-1">Document Generation</h1>
          <p className="text-gray-800 mb-4">
            <b>Need legal documents?</b><br />
            Start now to get your legal paperwork done quickly.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3 w-full">

          <Link to="/document" className="w-full sm:w-auto">
            <button className="w-full sm:w-auto bg-blue-700 hover:bg-blue-800 text-white font-medium py-2 px-5 rounded-md shadow transition duration-200">
              Generate documents
            </button>
          </Link>
          {/* you can place similar buttons or leave empty */}
        </div>
      </div>
       <div className="flex-1 bg-[#B8D2FC] p-6 rounded-2xl shadow-md max-w-sm min-h-[300px] flex flex-col justify-between transform transition-transform hover:scale-105 duration-300">
        <div>
          {/* <img className="w-10 h-10 mb-3" src="video-camera.png" alt="Document icon" /> */}
          <h1 className="text-2xl font-semibold text-gray-900 mb-1">Previous Services</h1>
          <p className="text-gray-800 mb-4">
            <b></b><br />
        Get all previous Services.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3 w-full">
          {/* you can place similar buttons or leave empty */}
        </div>
      </div>
    </div>
  );
}

export default Box1;
