import React, { useState } from 'react'
import { toast } from 'react-toastify';

const BMICalculator = () => {
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [gender, setGender] = useState("");
  const [bmi, setBmi] = useState("");

  const calculateBMI = (e) => {
    e.preventDefault();

    if (!height || !weight || !gender) {
      toast.error("ENTER VALID DATA PLEASE...........");
      return;
    }

    const heightInmeter = height / 100;
    const bmiValue = (weight / (heightInmeter * heightInmeter)).toFixed
      (2);
    setBmi(bmiValue);


    if (bmiValue < 18.5) {
      toast.warning("you are underweight, Take advice from a healtcare provider");
    }

    else if (bmiValue >= 18.5 && bmiValue < 24.9) {
      toast.success("you have normal weight. Keep maintaining a healthy lifestyle");
    }

    else if (bmiValue >= 25 && bmiValue < 29.9) {
      toast.warning("you are overweight, Take advice from a healtcare provider");
    }
    else {
      toast.error("you are in the obese range");
    }
  };


  return (

    <section className='bmi'>
      <h1>BMI CALCULATOR </h1>
      <div className="container">
        <div className="wrapper">
          <form onSubmit={calculateBMI}>
            <div>
              <label>Height (cm)</label>
              <input type="number" value={height} onChange={(e) => setHeight(e.target.value)} required />
            </div>

            <div>
              <label>Weight (kg)</label>
              <input type="number" value={weight} onChange={(e) => setWeight(e.target.value)} required />
            </div>

            <div>
              <label>Gender</label>
              <select
                value={gender}
                onChange={(e) => setGender(e.target.value)}
              >
                <option value="">Select Gender</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="prefer not to say">prefer not to say</option>

              </select>
            </div>

            <button type='submit'>calculate BMI</button>
          </form>
        </div>
        <div className="wrapper">
          <img src="/bmi.jpg" alt="bmiimage" />
        </div>
      </div>

    </section>
  )
}

export default BMICalculator