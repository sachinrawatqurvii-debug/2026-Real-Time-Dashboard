import axios from 'axios';
import React, { useEffect, useState, useCallback } from 'react';
import { AudioCheck } from './AudioCheck';
import successSound from "../../src/success.wav";
// import successSound from "/puppy.wav";
const ProductPage = ({ data }) => {
    const [loading, setLoading] = useState(true);
    const [styleId, setStyleId] = useState("");
    const [error, setError] = useState(null);
    const [voices, setVoices] = useState([]);

    useEffect(() => {
        const loadVoices = () => {
            const loadedVoices = window.speechSynthesis.getVoices();
            setVoices(loadedVoices);
            console.log("Voices loaded:", loadedVoices.length);

            // अगर voices available हैं, तो automatically speak करें
            if (loadedVoices.length > 0 && data?.[0]?.orders_2?.style_number) {
                // Auto-speak when voices are ready (optional)
                // speakInfo();
            }
        };

        // Initial load
        loadVoices();

        // Some browsers need this event
        if (window.speechSynthesis.onvoiceschanged !== undefined) {
            window.speechSynthesis.onvoiceschanged = loadVoices;
        }

        // Cleanup
        return () => {
            window.speechSynthesis.onvoiceschanged = null;
            window.speechSynthesis.cancel();
        };
    }, [data]);

    const speakInfo = () => {
        if (!data?.[0]?.orders_2?.style_number) return;

        // Speech synthesis को stop करें अगर पहले से चल रहा हो
        window.speechSynthesis.cancel();

        const styleNo = data[0].orders_2.style_number;
        const employeeName = data[0]?.employees?.user_name?.split(" / ")[0] || "अज्ञात";

        const text = `Style नंबर ${styleNo} के लिए कर्मचारी ${employeeName} है।`;

        const utterance = new SpeechSynthesisUtterance(text);
        utterance.rate = 0.8; // Speed slow करें
        utterance.pitch = 1;
        utterance.volume = 1;

        // Better voice selection
        const availableVoices = window.speechSynthesis.getVoices();
        console.log("Available voices:", availableVoices); // Debug के लिए

        // Hindi voice ढूंढें
        const hindiVoice = availableVoices.find(v =>
            v.lang.includes("hi") ||
            v.lang.includes("IN") ||
            v.name.toLowerCase().includes("hindi")
        );

        if (hindiVoice) {
            utterance.voice = hindiVoice;
            console.log("Using Hindi voice:", hindiVoice.name);
        } else {
            console.log("No Hindi voice found, using default");
        }

        // Event listeners add करें
        utterance.onstart = () => console.log("Speech started");
        utterance.onend = () => console.log("Speech ended");
        utterance.onerror = (event) => console.error("Speech error:", event);

        window.speechSynthesis.speak(utterance);
        console.log("Speaking text:", text);
    };



    speakInfo();

    const PRODUCT_API = "https://inventorybackend-m1z8.onrender.com/api/product";

    const fetchProductStyleId = useCallback(async (style_number) => {
        setLoading(true);
        setError(null);
        try {
            const response = await axios.get(`${PRODUCT_API}?style_code=${style_number}`);
            const product_id = response.data[0]?.style_id;
            setStyleId(product_id || "");
        } catch (error) {
            console.error("Failed to fetch product style id:", error);
            setError("Failed to load product details");
        } finally {
            setLoading(false);
        }
    }, []);
    const playSound = () => {
        const audio = new Audio(successSound);
        audio.play();
        console.log("Sound play")
    }


    useEffect(() => {
        fetchProductStyleId(data && data[0]?.orders_2?.style_number || 15018);
        playSound()
    }, [fetchProductStyleId]);



    const employeeImages = {
        sudhan: "https://res.cloudinary.com/der6k8zbm/image/upload/v1764168199/sudhan_kli39r.jpg",
        aslam: "https://res.cloudinary.com/der6k8zbm/image/upload/v1764168200/aslam_cgortt.jpg",
        nurul: "https://res.cloudinary.com/der6k8zbm/image/upload/v1764168199/nurul_ixzb81.jpg",
        "sah mohammad miyan": "https://res.cloudinary.com/der6k8zbm/image/upload/v1764168199/shan_mrko9c.jpg",
        mukhtar: "https://res.cloudinary.com/der6k8zbm/image/upload/v1764168202/mukhtar_dqciu4.jpg",
        niamuddin: "https://res.cloudinary.com/der6k8zbm/image/upload/v1764168199/niamuddin_iyhh8r.jpg",
        ranjeet: "https://res.cloudinary.com/der6k8zbm/image/upload/v1764168199/niamuddin_iyhh8r.jpg",
        qamaruddn: "https://res.cloudinary.com/der6k8zbm/image/upload/v1764168200/qamaruddin_x2htlc.jpg",
        dilshad: "https://res.cloudinary.com/der6k8zbm/image/upload/v1764168200/dilshad_vxc5jq.jpg",
        surendra: "https://res.cloudinary.com/der6k8zbm/image/upload/v1764168200/surendar_qycmxn.jpg",
        samsul: "https://res.cloudinary.com/der6k8zbm/image/upload/v1764168200/samsul_dmddbn.jpg",
        inamul: "https://res.cloudinary.com/der6k8zbm/image/upload/v1764168201/inamul_atsm3g.jpg",
        rampreet: "https://res.cloudinary.com/der6k8zbm/image/upload/v1764168200/rampreet_xsaybs.jpg",
        "idrees miyan": "https://res.cloudinary.com/der6k8zbm/image/upload/v1764168201/idrish_xktpcj.jpg",
    }


    console.log("incoming user ", employeeImages[data[0]?.employees?.user_name?.toLowerCase()?.split(" / ")[0]])
    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800 py-8 px-4">
            <div className="container mx-auto">
                <AudioCheck />

                <div className="flex gap-4 mb-6">
                    {/* <SpeakButton /> */}
                    <StatusIndicator
                        loading={loading}
                        hasData={!!styleId}
                        error={error}
                    />
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">

                    <div className="space-y-6">
                        {/* <div className="rounded-2xl ">

                            <div className=" flex justify-between  gap-2">
                                <InfoCard
                                    label="Employee Name"
                                    value="XYZ"
                                    valueClassName="bg-blue-600 text-white"
                                />
                                <InfoCard
                                    label="Style Number"
                                    value={data && data[0]?.orders_2?.style_number || 15018}
                                    valueClassName="bg-red-600 text-white"
                                />

                            </div>
                        </div> */}

                        {/* Employee Image Card */}
                        <div className="bg-gray-800 rounded-2xl  border border-gray-700">

                            <div className="relative group">
                                <img
                                    className="w-full h-[800px]  rounded-xl shadow-lg border-2 border-blue-500 transition-all duration-300 "
                                    src={`${employeeImages[data[0]?.employees?.user_name?.toLowerCase()?.split(" / ")[0]]}`}

                                    alt="Employee profile"
                                />
                                <div className="absolute inset-0 bg-blue-500 opacity-0 group-hover:opacity-10 rounded-xl transition-opacity duration-300"></div>
                            </div>
                        </div>
                    </div>

                    {/* Right Panel - Product Preview */}
                    <div className="bg-gray-800 rounded-2xl p-6 shadow-2xl border border-gray-700 h-full">

                        <div className="relative h-[1020px] rounded-xl overflow-hidden border-2 border-gray-600">
                            {loading ? (
                                <LoadingSpinner />
                            ) : error ? (
                                <ErrorMessage message={error} />
                            ) : styleId ? (
                                <iframe
                                    className="w-full h-full -mt-40 scale-105" // Slight scale to hide borders
                                    src={`https://www.myntra.com/${styleId}`}
                                    title="Product Preview"
                                    loading="lazy"
                                />
                            ) : (
                                <ErrorMessage message="No product data available" />
                            )}
                        </div>


                    </div>
                </div>
            </div>
        </div>
    );
};

// Reusable Info Card Component
const InfoCard = ({ label, value, valueClassName = "bg-gray-700 text-white" }) => (
    <div className="flex items-center justify-between p-3 bg-gray-700 rounded-lg">
        <span className="text-gray-300 font-medium">{label}: </span>
        <span className={`py-1 px-3 rounded-lg font-semibold text-sm ${valueClassName}`}>
            {value}
        </span>
    </div>
);

// Loading Spinner Component
const LoadingSpinner = () => (
    <div className="absolute inset-0 flex items-center justify-center bg-gray-900 bg-opacity-80">
        <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto"></div>
            <p className="text-white mt-4 font-medium">Loading product preview...</p>
        </div>
    </div>
);

// Error Message Component
const ErrorMessage = ({ message }) => (
    <div className="absolute inset-0 flex items-center justify-center bg-gray-900 bg-opacity-80">
        <div className="text-center p-4">
            <div className="text-red-500 text-4xl mb-2">⚠️</div>
            <p className="text-white font-medium">{message}</p>
        </div>
    </div>
);

// Status Indicator Component
const StatusIndicator = ({ loading, hasData, error }) => {
    if (loading) {
        return (
            <div className="flex items-center text-yellow-400">
                <div className="w-2 h-2 bg-yellow-400 rounded-full mr-2 animate-pulse"></div>
                Loading...
            </div>
        );
    }

    if (error) {
        return (
            <div className="flex items-center text-red-400">
                <div className="w-2 h-2 bg-red-400 rounded-full mr-2"></div>
                Error
            </div>
        );
    }

    if (hasData) {
        return (
            <div className="flex items-center text-green-400">
                <div className="w-2 h-2 bg-green-400 rounded-full mr-2"></div>
                Data Loaded
            </div>
        );
    }

    return (
        <div className="flex items-center text-gray-400">
            <div className="w-2 h-2 bg-gray-400 rounded-full mr-2"></div>
            No Data
        </div>
    );
};

export default ProductPage;