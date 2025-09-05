"use client";
import { useForm } from "react-hook-form";
import { Country, State, City } from "country-state-city";
import { useEffect, useState } from "react";
import toast, { Toaster } from "react-hot-toast";

const AddSchool = () => {
  const [country] = useState(Country.getCountryByCode("IN"));
  const [states, setStates] = useState([]);
  const [cities, setCities] = useState([]);
  const [selectedState, setSelectedState] = useState("");
  const [submitStatus, setSubmitStatus] = useState({ message: "", isError: false });

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors, isSubmitting },
  } = useForm();

  const watchedState = watch("state");

  useEffect(() => {
    if (watchedState) {
      setSelectedState(watchedState);
    }
  }, [watchedState]);
  useEffect(() => {
  const subscription = watch((value) => {
    if (value.image && value.image.length > 0) {
      console.log("React-hook-form captured image:", value.image[0]);
    }
  });
  return () => subscription.unsubscribe();
}, [watch]);

 const onSubmit = async (data) => {
  try {
    setSubmitStatus({ message: "", isError: false });

    const formData = new FormData();

    // Append all fields
    Object.keys(data).forEach((key) => {
      if (key === "image") {
        if (data.image && data.image.length > 0) {
          formData.append("image", data.image[0]);
        }
      } else {
        formData.append(key, data[key]);
      }
    });
    // for (let [key, value] of formData.entries()) {
    //   if (value instanceof File) {
    //     console.log(`File: ${key} - ${value.name}, ${value.size} bytes, ${value.type}`);
    //   } else {
    //     console.log(`Field: ${key} - ${value}`);
    //   }
    // }

    const res = await fetch("/api/school", {
      method: "POST",
      body: formData,
    });

    const result = await res.json();

    if (res.ok && result.success) {
      setSubmitStatus({
        message: result.message || "School added successfully!",
        isError: false,
      });
      toast.success(result.message || "School added successfully!")
      reset();
    } else {
      setSubmitStatus({
        message: result.error || "Error adding school",
        isError: true,
      });
      toast.error(result.message || "School added successfully!")
    }
  } catch (err) {
    console.error(err);
    setSubmitStatus({
      message: "Network error. Please try again.",
      isError: true,
    });
  }
};

  useEffect(() => {
    if (country) {
      const indiaStates = State.getStatesOfCountry("IN");
      setStates(indiaStates);
    }
  }, [country]);

  useEffect(() => {
    if (selectedState) {
      const citiesList = City.getCitiesOfState("IN", selectedState);
      setCities(citiesList);
      if (citiesList.length === 1) {
        setValue("city", citiesList[0].name);
      }
    } else {
      setCities([]);
      setValue("city", "");
    }
  }, [selectedState, setValue]);

  return (
    <section className="flex flex-col gap-5 py-5 xl:px-20 lg:px-14 md:px-8 px-4">
      <Toaster />
      <h1 className="font-Poppins xl:text-7xl lg:text-5xl md:text-3xl text-2xl italic font-medium text-center text-blue-400">
        ADD A SCHOOL
      </h1>

      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5">
        {/* School Name + Contact */}
        <div className="flex md:flex-row flex-col gap-5">
          <div className="relative md:w-1/2 w-full">
            <label htmlFor="schoolName" className="font-Poppins font-extralight">
              School Name
            </label>
            <input
              type="text"
              placeholder="Please Enter School Name"
              className={`w-full border-[1px] rounded-md h-10 px-2 font-Poppins text-lg ${
                errors.name ? "border-red-600" : "border-gray-300"
              }`}
              {...register("name", {
                required: "School Name is required",
                pattern: {
                  value: /^[A-Za-z0-9 .,&'()-]{3,100}$/,
                  message: "Please Enter a Valid School Name",
                },
              })}
            />
            {errors.name && (
              <p className="text-sm text-red-600 font-Poppins">{errors.name.message}</p>
            )}
          </div>

          <div className="relative md:w-1/2 w-full">
            <label htmlFor="contactNumber" className="font-Poppins font-extralight">
              Contact Number
            </label>
            <input
              type="text"
              placeholder="Please Enter Contact Number"
              className={`w-full border-[1px] rounded-md h-10 px-2 font-Poppins text-lg ${
                errors.contact ? "border-red-600" : "border-gray-300"
              }`}
              {...register("contact", {
                required: "Contact Number is required",
                pattern: {
                  value:
                    /^(?:\+91[-\s]?|91[-\s]?|0)?(?:[6-9]\d{9}|[1-9]\d{1,3}[-\s]?\d{6,8})$/,
                  message: "Please Enter a valid Contact Number",
                },
              })}
            />
            {errors.contact && (
              <p className="text-sm text-red-600 font-Poppins">{errors.contact.message}</p>
            )}
          </div>
        </div>

        {/* State + City */}
        <div className="flex md:flex-row flex-col gap-5">
          <div className="relative md:w-1/2 w-full">
            <label htmlFor="state" className="font-Poppins font-extralight">
              Choose State
            </label>
            <select
              className={`w-full border-[1px] rounded-md h-10 px-2 font-Poppins text-lg ${
                errors.state ? "border-red-600" : "border-gray-300"
              }`}
              {...register("state", {
                required: "Please Choose a State",
              })}
              onChange={(e) => {
                setSelectedState(e.target.value);
                setValue("state", e.target.value);
              }}
              defaultValue=""
            >
              <option value="" disabled>
                --Please Choose a State--
              </option>
              {states.map((st) => (
                <option key={st.isoCode} value={st.isoCode}>
                  {st.name}
                </option>
              ))}
            </select>
            {errors.state && (
              <p className="text-sm text-red-600 font-Poppins">{errors.state.message}</p>
            )}
          </div>
          <div className="relative md:w-1/2 w-full">
            <label htmlFor="city" className="font-Poppins font-extralight">
              Choose City
            </label>
            <select
              className={`w-full border-[1px] rounded-md h-10 px-2 font-Poppins text-lg ${
                errors.city ? "border-red-600" : "border-gray-300"
              }`}
              {...register("city", {
                required: "Please Choose a City",
              })}
              defaultValue=""
            >
              <option value="" disabled>
                --Please Choose a City--
              </option>
              {cities.map((ct) => (
                <option key={ct.name} value={ct.name}>
                  {ct.name}
                </option>
              ))}
            </select>
            {errors.city && (
              <p className="text-sm text-red-600 font-Poppins">{errors.city.message}</p>
            )}
          </div>
        </div>

        {/* Email + Image */}
        <div className="flex md:flex-row flex-col gap-5">
          <div className="relative md:w-1/2 w-full">
            <label htmlFor="email" className="font-Poppins font-extralight">
              Email
            </label>
            <input
              type="email"
              placeholder="Please Enter School Email"
              className={`w-full border-[1px] rounded-md h-10 px-2 font-Poppins text-lg ${
                errors.email_id ? "border-red-600" : "border-gray-300"
              }`}
              {...register("email_id", {
                required: "Please Enter School email Id",
                pattern: {
                  value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                  message: "Please enter a valid email Id",
                },
              })}
            />
            {errors.email_id && (
              <p className="text-sm text-red-600 font-Poppins">{errors.email_id.message}</p>
            )}
          </div>
          <div className="relative md:w-1/2 w-full">
            <label htmlFor="image" className="font-Poppins font-extralight">
              School Image
            </label>
            <input
              type="file"
               accept="image/jpeg,image/png,image/jpg,image/webp"
              className={`w-full border-[1px] rounded-md h-10 px-2 font-Poppins text-lg ${
                errors.image ? "border-red-600" : "border-gray-300"
              }`}
             {...register("image", {
  validate: {
    fileType: (files) =>
      !files.length || (files[0] && files[0].type.startsWith("image/"))
        ? true
        : "Only image files are allowed",
    fileSize: (files) =>
      !files.length || (files[0] && files[0].size <= 2 * 1024 * 1024)
        ? true
        : "File size must be less than 2MB",
  },
})}
            />
            {errors.image && (
              <p className="text-sm text-red-600 font-Poppins">{errors.image.message}</p>
            )}
          </div>
        </div>

        {/* Address */}
        <div className="relative w-full">
          <label htmlFor="address" className="font-Poppins font-extralight">
            Address
          </label>
          <textarea
            placeholder="Please Enter School Address"
            className={`w-full border-[1px] rounded-md h-28 resize-none p-2 font-Poppins text-lg ${
              errors.address ? "border-red-600" : "border-gray-300"
            }`}
            {...register("address", {
              required: "Please fill the School Address",
              minLength: {
                value: 20,
                message: "Minimum length should be 20 Characters",
              },
            })}
          />
          {errors.address && (
            <p className="text-sm text-red-600 font-Poppins">{errors.address.message}</p>
          )}
        </div>

        {/* Submit */}
        <div className="flex justify-center">
          <button
            type="submit"
            disabled={isSubmitting}
            className="h-10 w-96 cursor-pointer bg-blue-400 rounded-md text-white font-Poppins text-xl font-semibold disabled:bg-gray-400 disabled:cursor-not-allowed"
          >
            {isSubmitting ? "Submitting..." : "Submit"}
          </button>
        </div>
      </form>
    </section>
  );
};

export default AddSchool;
