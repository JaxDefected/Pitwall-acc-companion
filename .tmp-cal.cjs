var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __esm = (fn, res) => function __init() {
  return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
};
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/data/cars.ts
var commonConfig, cars;
var init_cars = __esm({
  "src/data/cars.ts"() {
    commonConfig = {
      tyrePressureStep: 0.1,
      toeStep: 0.01,
      camberStep: 0.1,
      eCUMapStep: 1,
      brakeTorqueRange: [80, 100],
      brakeTorqueStep: 1,
      steerRatioStep: 1,
      bumpStopWindowStep: 1,
      preloadStep: 10,
      damperStep: 1,
      rideHeightStep: 1,
      rearWingStep: 1,
      splitterStep: 1,
      brakeDuctRange: [0, 6],
      brakeDuctStep: 1
    };
    cars = {
      audi_r8_lms_gt2: {
        ...commonConfig,
        fullName: "Audi R8 LMS GT2",
        year: 2022,
        category: "gt2",
        tyrePressureRange: [17, 35],
        toeFrontRange: [-0.4, 0.4],
        toeRearRange: [-0.4, 0.4],
        camberFrontRange: [-3.5, -1.5],
        camberRearRange: [-3, -1],
        casterArr: [
          6.6,
          6.8,
          7,
          7.2,
          7.4,
          7.6,
          7.8,
          8,
          8.2,
          8.4,
          8.6,
          8.8,
          9,
          9.2,
          9.4,
          9.6,
          9.8,
          10,
          10.2,
          10.4,
          10.6,
          10.8,
          11,
          11.2,
          11.4,
          11.6,
          11.8,
          12,
          12.2,
          12.3,
          12.5,
          12.7,
          12.9,
          13.1,
          13.3
        ],
        eCUMapRange: [1, 8],
        brakeBiasRange: [50, 70],
        brakeBiasStep: 0.2,
        steerRatioRange: [12, 16],
        wheelRatesFront: [142e3, 16e4],
        wheelRatesRear: [146e3, 163e3],
        bumpStopRateRange: [300, 2e3],
        bumpStopRateStep: 100,
        bumpStopWindowFrontRange: [0, 0],
        bumpStopWindowRearRange: [0, 0],
        preloadRange: [10, 80],
        bumpSlowRange: [1, 22],
        reboundSlowRange: [1, 22],
        bumpFastRange: [0, 0],
        reboundFastRange: [0, 20],
        rideHeightFrontRange: [80, 100],
        rideHeightRearRange: [80, 110],
        rideHeightFrontRange_n24h: [80, 100],
        rideHeightRearRange_n24h: [80, 110],
        rearWingRange: [0, 4],
        splitterRange: [0, 0],
        antirollBarFrontRange: [1, 5],
        antirollBarRearRange: [1, 5]
      },
      ktm_xbow_gt2: {
        ...commonConfig,
        fullName: "KTM X-BOW GT2",
        year: 2021,
        category: "gt2",
        tyrePressureRange: [17, 35],
        toeFrontRange: [-0.4, 0.4],
        toeRearRange: [-0.4, 0.4],
        camberFrontRange: [-3.5, -1.5],
        camberRearRange: [-3, -1],
        casterArr: [
          3.2,
          3.4,
          3.6,
          3.9,
          4.1,
          4.3,
          4.5,
          4.7,
          4.9,
          5.2,
          5.4,
          5.6,
          5.8,
          6,
          6.2,
          6.5,
          6.7,
          6.9,
          7.1,
          7.3,
          7.5,
          7.8,
          8,
          8.2,
          8.4,
          8.6,
          8.8,
          9,
          9.2,
          9.5,
          9.7,
          9.9,
          10.1,
          10.3,
          10.5,
          10.7,
          10.9,
          11.1,
          11.4,
          11.6,
          11.8
        ],
        eCUMapRange: [0, 8],
        brakeBiasRange: [44, 65],
        brakeBiasStep: 0.2,
        steerRatioRange: [11, 17],
        wheelRatesFront: [87e3, 97e3, 107e3, 117e3, 127e3],
        wheelRatesRear: [81e3, 91e3, 101e3, 111e3, 121e3, 131e3],
        bumpStopRateRange: [300, 1e3],
        bumpStopRateStep: 100,
        bumpStopWindowFrontRange: [0, 52],
        bumpStopWindowRearRange: [0, 60],
        preloadRange: [10, 80],
        bumpSlowRange: [0, 24],
        reboundSlowRange: [0, 24],
        bumpFastRange: [0, 0],
        reboundFastRange: [0, 24],
        rideHeightFrontRange: [75, 100],
        rideHeightRearRange: [200, 250],
        rideHeightFrontRange_n24h: [75, 100],
        rideHeightRearRange_n24h: [200, 250],
        rearWingRange: [1, 9],
        splitterRange: [0, 0],
        antirollBarFrontRange: [1, 4],
        antirollBarRearRange: [1, 4]
      },
      maserati_mc20_gt2: {
        ...commonConfig,
        fullName: "Maserati GT2",
        year: 2023,
        category: "gt2",
        tyrePressureRange: [17, 35],
        toeFrontRange: [-0.4, 0.4],
        toeRearRange: [-0.4, 0.4],
        camberFrontRange: [-3.5, -1.5],
        camberRearRange: [-3, -1],
        casterArr: [8.5, 8.7, 8.9, 9.1, 9.2, 9.4, 9.6, 9.8, 9.9, 10.1, 10.3],
        eCUMapRange: [0, 8],
        brakeBiasRange: [55, 75],
        brakeBiasStep: 0.2,
        steerRatioRange: [11, 15],
        wheelRatesFront: [165180, 179540, 193900],
        wheelRatesRear: [173913, 189036, 204158],
        bumpStopRateRange: [300, 1500],
        bumpStopRearRateRange: [400, 5e3],
        bumpStopRateStep: 100,
        bumpStopRateRearStep: 200,
        bumpStopWindowFrontRange: [0, 15],
        bumpStopWindowRearRange: [0, 34],
        preloadRange: [20, 300],
        bumpSlowRange: [0, 11],
        reboundSlowRange: [0, 11],
        bumpFastRange: [0, 0],
        reboundFastRange: [0, 11],
        rideHeightFrontRange: [80, 100],
        rideHeightRearRange: [80, 110],
        rideHeightFrontRange_n24h: [80, 100],
        rideHeightRearRange_n24h: [80, 110],
        rearWingRange: [1, 16],
        splitterRange: [0, 2],
        antirollBarFrontRange: [1, 5],
        antirollBarRearRange: [1, 5]
      },
      mercedes_amg_gt2: {
        ...commonConfig,
        fullName: "Mercedes AMG GT2",
        year: 2023,
        category: "gt2",
        tyrePressureRange: [17, 35],
        toeFrontRange: [-0.2, 0.2],
        toeRearRange: [0, 0.31],
        camberFrontRange: [-3.5, -1.5],
        camberRearRange: [-3, -1],
        casterArr: [
          9.2,
          9.4,
          9.5,
          9.7,
          9.9,
          10.1,
          10.3,
          10.5,
          10.7,
          10.8,
          11,
          11.2,
          11.4,
          11.6,
          11.8,
          11.9,
          12.1,
          12.3,
          12.5,
          12.7,
          12.8,
          13,
          13.2,
          13.4,
          13.6,
          13.7,
          13.9,
          14.1,
          14.3,
          14.5,
          14.6,
          14.8,
          15,
          15.2,
          15.4,
          15.5,
          15.7,
          15.9,
          16.1,
          16.2,
          16.4
        ],
        eCUMapRange: [0, 8],
        brakeBiasRange: [55, 64.9],
        brakeBiasStep: 0.3,
        steerRatioRange: [10, 17],
        wheelRatesFront: [78e3, 88e3, 104e3],
        wheelRatesRear: [66e3, 76e3, 86e3],
        bumpStopRateRange: [1e3, 1e3],
        bumpStopRateStep: 100,
        bumpStopWindowFrontRange: [0, 0],
        bumpStopWindowRearRange: [0, 0],
        preloadRange: [10, 80],
        bumpSlowRange: [0, 24],
        reboundSlowRange: [0, 24],
        bumpFastRange: [0, 0],
        reboundFastRange: [0, 24],
        rideHeightFrontRange: [122, 140],
        rideHeightRearRange: [140, 160],
        rideHeightFrontRange_n24h: [122, 140],
        rideHeightRearRange_n24h: [140, 160],
        rearWingRange: [1, 8],
        splitterRange: [0, 0],
        antirollBarFrontRange: [1, 5],
        antirollBarRearRange: [1, 5]
      },
      porsche_935: {
        ...commonConfig,
        fullName: "Porsche 935",
        year: 2019,
        category: "gt2",
        tyrePressureRange: [17, 35],
        toeFrontRange: [-0.4, 0.4],
        toeRearRange: [-0.4, 0.4],
        camberFrontRange: [-3.5, -1.5],
        camberRearRange: [-3, -1],
        casterArr: [
          7.3,
          7.4,
          7.5,
          7.6,
          7.7,
          7.8,
          7.9,
          8,
          8.1,
          8.2,
          8.3,
          8.4,
          8.5,
          8.6,
          8.7,
          8.8,
          8.9,
          9,
          9.1,
          9.2,
          9.3,
          9.4,
          9.5,
          9.6,
          9.7,
          9.8,
          9.9,
          10,
          10.1,
          10.2,
          10.3
        ],
        casterRange: [7.3, 10.3],
        casterStep: 0.1,
        eCUMapRange: [1, 1],
        brakeBiasRange: [50, 65],
        brakeBiasStep: 0.2,
        steerRatioRange: [11, 17],
        wheelRatesFront: [0, 1, 2, 3],
        wheelRatesRear: [0, 1, 2, 3],
        bumpStopRateRange: [1e3, 1e3],
        bumpStopRateStep: 100,
        bumpStopWindowFrontRange: [0, 120],
        bumpStopWindowRearRange: [0, 200],
        preloadRange: [0, 0],
        bumpSlowRange: [0, 11],
        reboundSlowRange: [0, 11],
        bumpFastRange: [0, 0],
        reboundFastRange: [0, 12],
        rideHeightFrontRange: [90, 110],
        rideHeightRearRange: [160, 190],
        rideHeightFrontRange_n24h: [90, 110],
        rideHeightRearRange_n24h: [160, 190],
        rearWingRange: [1, 10],
        splitterRange: [0, 0],
        antirollBarFrontRange: [1, 3],
        antirollBarRearRange: [1, 3]
      },
      porsche_991_gt2_rs_mr: {
        ...commonConfig,
        fullName: "Porsche 991II GT2 RS CS Evo",
        year: 2023,
        category: "gt2",
        tyrePressureRange: [17, 35],
        toeFrontRange: [-0.4, 0.4],
        toeRearRange: [-0.4, 0.4],
        camberFrontRange: [-3.5, -1.5],
        camberRearRange: [-3, -1],
        casterArr: [
          7.3,
          7.4,
          7.5,
          7.6,
          7.7,
          7.8,
          7.9,
          8,
          8.1,
          8.2,
          8.3,
          8.4,
          8.5,
          8.6,
          8.7,
          8.8,
          8.9,
          9,
          9.1,
          9.2,
          9.3,
          9.4,
          9.5,
          9.6,
          9.7,
          9.8,
          9.9,
          10,
          10.1,
          10.2,
          10.3
        ],
        casterRange: [7.3, 10.3],
        casterStep: 0.1,
        eCUMapRange: [1, 1],
        brakeBiasRange: [50, 65],
        brakeBiasStep: 0.2,
        steerRatioRange: [11, 17],
        wheelRatesFront: [0, 1, 2, 3],
        wheelRatesRear: [0, 1, 2, 3],
        bumpStopRateRange: [1e3, 1e3],
        bumpStopRateStep: 100,
        bumpStopWindowFrontRange: [0, 120],
        bumpStopWindowRearRange: [0, 200],
        preloadRange: [0, 0],
        bumpSlowRange: [0, 11],
        reboundSlowRange: [0, 11],
        bumpFastRange: [0, 0],
        reboundFastRange: [0, 12],
        rideHeightFrontRange: [100, 120],
        rideHeightRearRange: [167, 185],
        rideHeightFrontRange_n24h: [100, 120],
        rideHeightRearRange_n24h: [167, 185],
        rearWingRange: [1, 10],
        splitterRange: [0, 0],
        antirollBarFrontRange: [1, 3],
        antirollBarRearRange: [1, 3]
      },
      amr_v8_vantage_gt3: {
        ...commonConfig,
        fullName: "AMR V8 Vantage GT3",
        year: 2019,
        category: "gt3",
        tyrePressureRange: [20.3, 35],
        toeFrontRange: [-0.4, 0.4],
        toeRearRange: [-0.4, 0.4],
        camberFrontRange: [-4, -1.5],
        camberRearRange: [-3.5, -1],
        casterArr: [
          10.7,
          10.9,
          11.1,
          11.3,
          11.5,
          11.6,
          11.8,
          12,
          12.2,
          12.4,
          12.5,
          12.7,
          12.9,
          13.1,
          13.3,
          13.4,
          13.6,
          13.8,
          14,
          14.2,
          14.3,
          14.5,
          14.7,
          14.9,
          15,
          15.2,
          15.4,
          15.6,
          15.7,
          15.9,
          16.1
        ],
        eCUMapRange: [1, 8],
        brakeBiasRange: [57, 78],
        brakeBiasStep: 0.2,
        steerRatioRange: [14, 18],
        wheelRatesFront: [
          115e3,
          125e3,
          135e3,
          145e3,
          155e3,
          165e3,
          175e3,
          185e3
        ],
        wheelRatesRear: [
          105e3,
          115e3,
          125e3,
          135e3,
          145e3,
          155e3,
          165e3,
          175e3,
          185e3,
          195e3
        ],
        bumpStopRateRange: [300, 2500],
        bumpStopRateStep: 100,
        bumpStopWindowFrontRange: [0, 23],
        bumpStopWindowRearRange: [0, 68],
        preloadRange: [20, 300],
        bumpSlowRange: [0, 40],
        reboundSlowRange: [0, 40],
        bumpFastRange: [0, 49],
        reboundFastRange: [0, 49],
        rideHeightFrontRange: [53, 80],
        rideHeightRearRange: [53, 90],
        rideHeightFrontRange_n24h: [70, 90],
        rideHeightRearRange_n24h: [70, 100],
        rearWingRange: [0, 10],
        splitterRange: [0, 0],
        antirollBarFrontRange: [1, 5],
        antirollBarRearRange: [1, 5]
      },
      audi_r8_lms_evo: {
        ...commonConfig,
        fullName: "Audi R8 LMS evo",
        year: 2019,
        category: "gt3",
        tyrePressureRange: [20.3, 35],
        toeFrontRange: [-0.4, 0.4],
        toeRearRange: [-0.4, 0.4],
        camberFrontRange: [-4, -1.5],
        camberRearRange: [-3.5, -1],
        casterArr: [
          8.8,
          9.1,
          9.3,
          9.6,
          9.8,
          10,
          10.3,
          10.5,
          10.8,
          11,
          11.2,
          11.5,
          11.7,
          11.9,
          12.2,
          12.4,
          12.6,
          12.9,
          13.1,
          13.3,
          13.6,
          13.8,
          14,
          14.3,
          14.5,
          14.7,
          15,
          15.2,
          15.4,
          15.7,
          15.9,
          16.1,
          16.3,
          16.6,
          16.8
        ],
        eCUMapRange: [1, 8],
        brakeBiasRange: [50, 71],
        brakeBiasStep: 0.2,
        steerRatioRange: [12, 18],
        wheelRatesFront: [112e3, 132e3, 153e3, 174e3, 185e3, 195e3],
        wheelRatesRear: [124e3, 144e3, 163e3, 173e3, 183e3, 202e3],
        bumpStopRateRange: [300, 2500],
        bumpStopRateStep: 100,
        bumpStopWindowFrontRange: [0, 32],
        bumpStopWindowRearRange: [0, 72],
        preloadRange: [20, 300],
        bumpSlowRange: [0, 40],
        reboundSlowRange: [0, 40],
        bumpFastRange: [0, 49],
        reboundFastRange: [0, 49],
        rideHeightFrontRange: [54, 80],
        rideHeightRearRange: [54, 90],
        rideHeightFrontRange_n24h: [70, 90],
        rideHeightRearRange_n24h: [70, 100],
        rearWingRange: [0, 5],
        splitterRange: [0, 0],
        antirollBarFrontRange: [1, 5],
        antirollBarRearRange: [1, 5]
      },
      audi_r8_lms_evo_ii: {
        ...commonConfig,
        fullName: "Audi R8 LMS evo ii",
        year: 2022,
        category: "gt3",
        tyrePressureRange: [20.3, 35],
        toeFrontRange: [-0.4, 0.4],
        toeRearRange: [-0.4, 0.4],
        camberFrontRange: [-4, -1.5],
        camberRearRange: [-3.5, -1],
        casterArr: [
          8.8,
          9.1,
          9.3,
          9.6,
          9.8,
          10,
          10.3,
          10.5,
          10.8,
          11,
          11.2,
          11.5,
          11.7,
          11.9,
          12.2,
          12.4,
          12.6,
          12.9,
          13.1,
          13.3,
          13.6,
          13.8,
          14,
          14.3,
          14.5,
          14.7,
          15,
          15.2,
          15.4,
          15.7,
          15.9,
          16.1,
          16.3,
          16.6,
          16.8
        ],
        eCUMapRange: [1, 8],
        brakeBiasRange: [50, 71],
        brakeBiasStep: 0.2,
        steerRatioRange: [12, 18],
        wheelRatesFront: [112e3, 132e3, 153e3, 174e3, 185e3, 195e3],
        wheelRatesRear: [124e3, 144e3, 163e3, 173e3, 183e3, 202e3],
        bumpStopRateRange: [300, 2500],
        bumpStopRateStep: 100,
        bumpStopWindowFrontRange: [0, 32],
        bumpStopWindowRearRange: [0, 72],
        preloadRange: [20, 300],
        bumpSlowRange: [0, 40],
        reboundSlowRange: [0, 40],
        bumpFastRange: [0, 49],
        reboundFastRange: [0, 49],
        rideHeightFrontRange: [54, 80],
        rideHeightRearRange: [54, 90],
        rideHeightFrontRange_n24h: [70, 90],
        rideHeightRearRange_n24h: [70, 100],
        rearWingRange: [0, 5],
        splitterRange: [0, 0],
        antirollBarFrontRange: [1, 5],
        antirollBarRearRange: [1, 5]
      },
      bentley_continental_gt3_2018: {
        ...commonConfig,
        fullName: "Bentley Continental GT3",
        year: 2018,
        category: "gt3",
        tyrePressureRange: [20.3, 35],
        toeFrontRange: [-0.4, 0.4],
        toeRearRange: [-0.4, 0.4],
        camberFrontRange: [-4, -1.5],
        camberRearRange: [-3.5, -1],
        casterArr: [
          8.3,
          8.5,
          8.8,
          9,
          9.2,
          9.5,
          9.7,
          10,
          10.2,
          10.5,
          10.7,
          10.9,
          11.2,
          11.4,
          11.7,
          11.9,
          12.1,
          12.4,
          12.6,
          12.9,
          13.1,
          13.3,
          13.6,
          13.8,
          14,
          14.3,
          14.5,
          14.8,
          15,
          15.2,
          15.5
        ],
        eCUMapRange: [1, 8],
        brakeBiasRange: [57, 78],
        brakeBiasStep: 0.2,
        steerRatioRange: [10, 15],
        wheelRatesFront: [
          115e3,
          12e4,
          125e3,
          13e4,
          135e3,
          14e4,
          145e3,
          15e4,
          155e3,
          16e4,
          165e3,
          175e3,
          18e4,
          185e3
        ],
        wheelRatesRear: [
          95e3,
          1e5,
          105e3,
          11e4,
          115e3,
          12e4,
          125e3,
          13e4,
          135e3,
          14e4,
          145e3,
          15e4,
          155e3,
          16e4,
          165e3,
          175e3,
          18e4,
          185e3,
          19e4,
          195e3
        ],
        bumpStopRateRange: [300, 2500],
        bumpStopRateStep: 100,
        bumpStopWindowFrontRange: [0, 30],
        bumpStopWindowRearRange: [0, 58],
        preloadRange: [20, 300],
        bumpSlowRange: [0, 40],
        reboundSlowRange: [0, 40],
        bumpFastRange: [0, 49],
        reboundFastRange: [0, 49],
        rideHeightFrontRange: [54, 80],
        rideHeightRearRange: [54, 90],
        rideHeightFrontRange_n24h: [70, 90],
        rideHeightRearRange_n24h: [70, 100],
        rearWingRange: [0, 10],
        splitterRange: [0, 0],
        antirollBarFrontRange: [1, 5],
        antirollBarRearRange: [1, 5]
      },
      bmw_m4_gt3: {
        ...commonConfig,
        fullName: "BMW M4 GT3",
        year: 2022,
        category: "gt3",
        tyrePressureRange: [20.3, 35],
        toeFrontRange: [-0.2, 0.2],
        toeRearRange: [0, 0.31],
        camberFrontRange: [-4, -1.5],
        camberRearRange: [-3.5, -1],
        casterArr: [
          6.1,
          6.3,
          6.5,
          6.7,
          6.9,
          7.1,
          7.3,
          7.5,
          7.7,
          7.9,
          8.1,
          8.3,
          8.5,
          8.7,
          8.9,
          9.1,
          9.3,
          9.5,
          9.7,
          9.9,
          10.1,
          10.3,
          10.4,
          10.6,
          10.8,
          11,
          11.2,
          11.4,
          11.6,
          11.8,
          12,
          12.4,
          12.6,
          12.8,
          13,
          13.2,
          13.4,
          13.6,
          13.7,
          13.9
        ],
        eCUMapRange: [1, 8],
        brakeBiasRange: [48.5, 68],
        brakeBiasStep: 0.3,
        steerRatioRange: [10, 17],
        wheelRatesFront: [105e3, 12e4, 135e3, 15e4, 165e3, 18e4],
        wheelRatesRear: [9e4, 105e3, 12e4, 135e3, 15e4, 165e3],
        bumpStopRateRange: [200, 1500],
        bumpStopRateStep: 50,
        bumpStopWindowFrontRange: [0, 32],
        bumpStopWindowRearRange: [0, 60],
        preloadRange: [20, 300],
        bumpSlowRange: [0, 40],
        reboundSlowRange: [0, 40],
        bumpFastRange: [0, 49],
        reboundFastRange: [0, 49],
        rideHeightFrontRange: [50, 70],
        rideHeightRearRange: [50, 80],
        rideHeightFrontRange_n24h: [70, 90],
        rideHeightRearRange_n24h: [70, 100],
        rearWingRange: [0, 8],
        splitterRange: [0, 0],
        antirollBarFrontRange: [1, 5],
        antirollBarRearRange: [1, 5]
      },
      bmw_m6_gt3: {
        ...commonConfig,
        fullName: "BMW M6 GT3",
        year: 2017,
        category: "gt3",
        tyrePressureRange: [20.3, 35],
        toeFrontRange: [-0.2, 0.2],
        toeRearRange: [0, 0.31],
        camberFrontRange: [-4, -1.5],
        camberRearRange: [-3.5, -1],
        casterArr: [
          6.7,
          6.9,
          7.1,
          7.4,
          7.6,
          7.8,
          8,
          8.2,
          8.4,
          8.6,
          8.8,
          9,
          9.2,
          9.4,
          9.7,
          9.9,
          10.1,
          10.3,
          10.5,
          10.7,
          10.9,
          11.1,
          11.3,
          11.5,
          11.7,
          11.9,
          12.1,
          12.3,
          12.5,
          12.7,
          12.9,
          13.1,
          13.3,
          13.5,
          13.7,
          13.9,
          14.2,
          14.4,
          14.6,
          14.8,
          15
        ],
        eCUMapRange: [1, 8],
        brakeBiasRange: [47.5, 67],
        brakeBiasStep: 0.3,
        steerRatioRange: [10, 17],
        wheelRatesFront: [136e3, 146e3, 156e3, 166e3, 176e3, 186e3],
        wheelRatesRear: [96e3, 106e3, 116e3, 126e3, 136e3, 146e3],
        bumpStopRateRange: [300, 2500],
        bumpStopRateStep: 100,
        bumpStopWindowFrontRange: [0, 28],
        bumpStopWindowRearRange: [0, 56],
        preloadRange: [20, 300],
        bumpSlowRange: [0, 40],
        reboundSlowRange: [0, 40],
        bumpFastRange: [0, 49],
        reboundFastRange: [0, 49],
        rideHeightFrontRange: [52, 70],
        rideHeightRearRange: [52, 80],
        rideHeightFrontRange_n24h: [70, 90],
        rideHeightRearRange_n24h: [70, 100],
        rearWingRange: [0, 7],
        splitterRange: [0, 0],
        antirollBarFrontRange: [1, 5],
        antirollBarRearRange: [1, 5]
      },
      ferrari_296_gt3: {
        ...commonConfig,
        fullName: "Ferrari 296 GT3",
        year: 2023,
        category: "gt3",
        tyrePressureRange: [20.3, 35],
        toeFrontRange: [-0.4, 0.4],
        toeRearRange: [-0.4, 0.4],
        camberFrontRange: [-4, -1.5],
        camberRearRange: [-3.5, -1],
        casterArr: [
          8.5,
          8.7,
          8.9,
          9.1,
          9.2,
          9.4,
          9.6,
          9.8,
          9.9,
          10.1,
          10.3,
          10.5,
          10.6,
          10.8,
          11,
          11.2,
          11.3,
          11.5,
          11.7,
          11.9,
          12,
          12.2,
          12.4,
          12.6,
          12.7,
          12.9,
          13.1,
          13.3,
          13.4,
          13.6,
          13.8
        ],
        eCUMapRange: [1, 12],
        brakeBiasRange: [50, 75],
        brakeBiasStep: 0.2,
        steerRatioRange: [13, 17],
        wheelRatesFront: [
          163769,
          170068,
          176367,
          182666,
          188964,
          195263,
          201562,
          207861,
          214160
        ],
        wheelRatesRear: [
          122091,
          129273,
          136455,
          143637,
          150818,
          158e3,
          165182,
          172364,
          179546
        ],
        bumpStopRateRange: [300, 1500],
        bumpStopFrontRateRange: [300, 1500],
        bumpStopRearRateRange: [400, 5e3],
        bumpStopRateStep: 100,
        bumpStopRateFrontStep: 100,
        bumpStopRateRearStep: 200,
        bumpStopWindowFrontRange: [0, 16],
        bumpStopWindowRearRange: [0, 38],
        preloadRange: [20, 300],
        bumpSlowRange: [0, 11],
        reboundSlowRange: [0, 11],
        bumpFastRange: [0, 12],
        reboundFastRange: [0, 12],
        rideHeightFrontRange: [50, 75],
        rideHeightRearRange: [50, 75],
        rideHeightFrontRange_n24h: [70, 90],
        rideHeightRearRange_n24h: [70, 90],
        rearWingRange: [0, 12],
        splitterRange: [0, 0],
        antirollBarFrontRange: [1, 5],
        antirollBarRearRange: [1, 5]
      },
      ferrari_488_gt3_evo: {
        ...commonConfig,
        fullName: "Ferrari 488 GT3 Evo",
        year: 2020,
        category: "gt3",
        tyrePressureRange: [20.3, 35],
        toeFrontRange: [-0.4, 0.4],
        toeRearRange: [-0.4, 0.4],
        camberFrontRange: [-4, -1.5],
        camberRearRange: [-3.5, -1],
        casterArr: [
          5,
          5.1,
          5.3,
          5.5,
          5.6,
          5.8,
          6,
          6.1,
          6.3,
          6.5,
          6.6,
          6.8,
          7,
          7.1,
          7.3,
          7.5,
          7.6,
          7.8,
          8,
          8.1,
          8.3,
          8.5,
          8.6,
          8.8,
          9,
          9.1,
          9.3,
          9.5,
          9.6,
          9.8,
          9.9,
          10.1,
          10.3,
          10.4,
          10.6,
          10.8,
          10.9,
          11.1,
          11.2,
          11.4,
          11.6,
          11.7,
          11.9,
          12.1,
          12.2,
          12.4,
          12.5,
          12.7,
          12.9,
          13,
          13.2,
          13.3,
          13.5,
          13.7,
          13.8,
          14,
          14.1,
          14.3,
          14.4,
          14.6,
          14.8,
          14.9,
          15.1,
          15.2,
          15.4,
          15.5,
          15.7,
          15.9,
          16,
          16.2,
          16.3,
          16.5,
          16.6,
          16.8,
          16.9,
          17.1,
          17.3,
          17.4,
          17.6,
          17.7,
          17.9,
          18,
          18.2,
          18.3,
          18.5,
          18.6,
          18.8,
          18.9,
          19.1,
          19.2,
          19.4,
          19.5,
          19.7,
          19.8,
          20,
          20.1,
          20.3,
          20.4,
          20.6
        ],
        eCUMapRange: [1, 12],
        brakeBiasRange: [47, 68],
        brakeBiasStep: 0.2,
        steerRatioRange: [10, 17],
        wheelRatesFront: [
          94e3,
          101e3,
          107e3,
          113e3,
          12e4,
          126e3,
          138600,
          151e3,
          163800,
          176e3,
          189e3
        ],
        wheelRatesRear: [
          106e3,
          113e3,
          12e4,
          127e3,
          134e3,
          141e3,
          155e3,
          169500,
          183600,
          198e3,
          212e3
        ],
        bumpStopRateRange: [300, 2500],
        bumpStopRateStep: 100,
        bumpStopWindowFrontRange: [0, 19],
        bumpStopWindowRearRange: [0, 60],
        preloadRange: [20, 300],
        bumpSlowRange: [0, 11],
        reboundSlowRange: [0, 11],
        bumpFastRange: [0, 12],
        reboundFastRange: [0, 12],
        rideHeightFrontRange: [55, 80],
        rideHeightRearRange: [55, 80],
        rideHeightFrontRange_n24h: [70, 100],
        rideHeightRearRange_n24h: [70, 100],
        rearWingRange: [0, 14],
        splitterRange: [0, 0],
        antirollBarFrontRange: [1, 10],
        antirollBarRearRange: [1, 10]
      },
      ford_mustang_gt3: {
        ...commonConfig,
        fullName: "Ford Mustang GT3",
        year: 2024,
        category: "gt3",
        tyrePressureRange: [20.3, 35],
        toeFrontRange: [-0.2, 0.2],
        toeRearRange: [-0.1, 0.3],
        camberFrontRange: [-4, -1.5],
        camberRearRange: [-3.5, -1],
        casterArr: [
          5.3,
          5.5,
          5.7,
          5.9,
          6.1,
          6.2,
          6.4,
          6.6,
          6.8,
          6.9,
          7.1,
          7.3,
          7.5,
          7.6,
          7.8,
          8,
          8.2,
          8.3,
          8.5,
          8.7,
          8.9,
          9,
          9.2,
          9.4,
          9.6,
          9.7,
          9.9,
          10.1,
          10.3,
          10.4,
          10.6,
          10.8,
          10.9,
          11.1,
          11.3,
          11.5,
          11.6,
          11.8,
          12,
          12.1,
          12.3
        ],
        eCUMapRange: [1, 3],
        brakeBiasRange: [48.5, 68],
        brakeBiasStep: 0.3,
        steerRatioRange: [10, 17],
        wheelRatesFront: [105e3, 12e4, 135e3, 15e4, 165e3, 18e4],
        wheelRatesRear: [9e4, 105e3, 12e4, 135e3, 15e4, 165e3],
        bumpStopRateRange: [200, 2500],
        bumpStopRateStep: 50,
        bumpStopWindowFrontRange: [0, 32],
        bumpStopWindowRearRange: [0, 60],
        preloadRange: [20, 300],
        bumpSlowRange: [0, 11],
        reboundSlowRange: [0, 11],
        bumpFastRange: [0, 11],
        reboundFastRange: [0, 11],
        rideHeightFrontRange: [50, 70],
        rideHeightRearRange: [50, 80],
        rideHeightFrontRange_n24h: [70, 90],
        rideHeightRearRange_n24h: [70, 100],
        rearWingRange: [0, 8],
        splitterRange: [0, 1],
        antirollBarFrontRange: [1, 5],
        antirollBarRearRange: [1, 5]
      },
      honda_nsx_gt3_evo: {
        ...commonConfig,
        fullName: "Honda NSX GT3 Evo",
        year: 2019,
        category: "gt3",
        tyrePressureRange: [20.3, 35],
        toeFrontRange: [-0.4, 0.4],
        toeRearRange: [-0.4, 0.4],
        camberFrontRange: [-4, -1.5],
        camberRearRange: [-3.5, -1],
        casterArr: [7.2, 7.4, 7.6, 7.8, 8, 8.2, 8.4, 8.6, 8.8, 8.9, 9.1],
        eCUMapRange: [1, 8],
        brakeBiasRange: [44, 65],
        brakeBiasStep: 0.2,
        steerRatioRange: [10, 15],
        wheelRatesFront: [
          73e3,
          79080,
          85160,
          91240,
          97320,
          103400,
          109480,
          115560,
          121640,
          127720,
          133800,
          139880,
          145960,
          152040,
          158120,
          164200,
          170280
        ],
        wheelRatesRear: [
          126800,
          134700,
          142600,
          150500,
          158400,
          166300,
          174200,
          182100,
          19e4,
          197900,
          205800,
          213700,
          221600,
          229500,
          237400,
          245300,
          253200
        ],
        bumpStopRateRange: [200, 600],
        bumpStopRateStep: 50,
        bumpStopWindowFrontRange: [0, 35],
        bumpStopWindowRearRange: [0, 72],
        preloadRange: [20, 300],
        bumpSlowRange: [0, 16],
        reboundSlowRange: [0, 16],
        bumpFastRange: [0, 15],
        reboundFastRange: [0, 15],
        rideHeightFrontRange: [54, 80],
        rideHeightRearRange: [54, 90],
        rideHeightFrontRange_n24h: [70, 90],
        rideHeightRearRange_n24h: [70, 100],
        rearWingRange: [1, 12],
        splitterRange: [0, 0],
        antirollBarFrontRange: [1, 5],
        antirollBarRearRange: [1, 5]
      },
      lamborghini_huracan_gt3_evo: {
        ...commonConfig,
        fullName: "Lamborghini Huracan GT3 Evo",
        year: 2019,
        category: "gt3",
        tyrePressureRange: [20.3, 35],
        toeFrontRange: [-0.4, 0.4],
        toeRearRange: [-0.4, 0.4],
        camberFrontRange: [-4, -1.5],
        camberRearRange: [-3.5, -1],
        casterArr: [
          6.2,
          6.5,
          6.7,
          7,
          7.3,
          7.5,
          7.8,
          8.1,
          8.3,
          8.6,
          8.9,
          9.1,
          9.4,
          9.6,
          9.9,
          10.2,
          10.4,
          10.7,
          10.9,
          11.2,
          11.5,
          11.7,
          12,
          12.2,
          12.5,
          12.8,
          13,
          13.3,
          13.5,
          13.8,
          14,
          14.3,
          14.5,
          14.8,
          15
        ],
        eCUMapRange: [1, 8],
        brakeBiasRange: [50, 71],
        brakeBiasStep: 0.2,
        steerRatioRange: [10, 15],
        wheelRatesFront: [121e3, 144e3, 167e3, 19e4, 201e3, 212e3],
        wheelRatesRear: [117e3, 136e3, 154e3, 164e3, 173e3, 191e3],
        bumpStopRateRange: [300, 2500],
        bumpStopRateStep: 100,
        bumpStopWindowFrontRange: [0, 31],
        bumpStopWindowRearRange: [0, 72],
        preloadRange: [20, 300],
        bumpSlowRange: [0, 40],
        reboundSlowRange: [0, 40],
        bumpFastRange: [0, 49],
        reboundFastRange: [0, 49],
        rideHeightFrontRange: [54, 80],
        rideHeightRearRange: [54, 90],
        rideHeightFrontRange_n24h: [70, 90],
        rideHeightRearRange_n24h: [70, 90],
        rearWingRange: [0, 12],
        splitterRange: [0, 0],
        antirollBarFrontRange: [1, 5],
        antirollBarRearRange: [1, 5]
      },
      lamborghini_huracan_gt3_evo2: {
        ...commonConfig,
        fullName: "Lamborghini Huracan GT3 EVO2",
        year: 2023,
        category: "gt3",
        tyrePressureRange: [20.3, 35],
        toeFrontRange: [-0.4, 0.4],
        toeRearRange: [-0.4, 0.4],
        camberFrontRange: [-4, -1.5],
        camberRearRange: [-3.5, -1],
        casterArr: [
          6.2,
          6.5,
          6.7,
          7,
          7.3,
          7.5,
          7.8,
          8.1,
          8.3,
          8.6,
          8.9,
          9.1,
          9.4,
          9.6,
          9.9,
          10.2,
          10.4,
          10.7,
          10.9,
          11.2,
          11.5,
          11.7,
          12,
          12.2,
          12.5,
          12.8,
          13,
          13.3,
          13.5,
          13.8,
          14,
          14.3,
          14.5,
          14.8,
          15
        ],
        eCUMapRange: [1, 8],
        brakeBiasRange: [50, 71],
        brakeBiasStep: 0.2,
        steerRatioRange: [10, 15],
        wheelRatesFront: [121e3, 144e3, 167e3, 19e4, 201e3, 212e3],
        wheelRatesRear: [117e3, 136e3, 154e3, 164e3, 173e3, 191e3],
        bumpStopRateRange: [300, 2500],
        bumpStopRateStep: 100,
        bumpStopWindowFrontRange: [0, 31],
        bumpStopWindowRearRange: [0, 72],
        preloadRange: [20, 300],
        bumpSlowRange: [0, 40],
        reboundSlowRange: [0, 40],
        bumpFastRange: [0, 49],
        reboundFastRange: [0, 49],
        rideHeightFrontRange: [54, 80],
        rideHeightRearRange: [54, 90],
        rideHeightFrontRange_n24h: [70, 90],
        rideHeightRearRange_n24h: [70, 90],
        rearWingRange: [0, 12],
        splitterRange: [0, 0],
        antirollBarFrontRange: [1, 5],
        antirollBarRearRange: [1, 5]
      },
      lexus_rc_f_gt3: {
        ...commonConfig,
        fullName: "Lexus RC F GT3",
        year: 2016,
        category: "gt3",
        tyrePressureRange: [20.3, 35],
        toeFrontRange: [-0.4, 0.4],
        toeRearRange: [-0.4, 0.4],
        camberFrontRange: [-4, -1.5],
        camberRearRange: [-3.5, -1],
        casterArr: [
          7.9,
          8.1,
          8.3,
          8.5,
          8.7,
          8.8,
          9,
          9.2,
          9.4,
          9.6,
          9.8,
          10,
          10.2,
          10.4,
          10.6,
          10.8,
          10.9,
          11.1,
          11.3,
          11.5,
          11.7,
          11.9,
          12.1,
          12.3,
          12.5,
          12.6,
          12.8,
          13,
          13.2,
          13.4,
          13.6
        ],
        eCUMapRange: [1, 5],
        brakeBiasRange: [50, 71],
        brakeBiasStep: 0.2,
        steerRatioRange: [11, 17],
        wheelRatesFront: [96e3, 115e3, 134e3, 154e3, 173e3, 192e3],
        wheelRatesRear: [87e3, 112e3, 136e3, 154e3, 175e3, 21e4],
        bumpStopRateRange: [300, 2500],
        bumpStopRateStep: 100,
        bumpStopWindowFrontRange: [0, 26],
        bumpStopWindowRearRange: [0, 72],
        preloadRange: [20, 160],
        bumpSlowRange: [0, 40],
        reboundSlowRange: [0, 40],
        bumpFastRange: [0, 49],
        reboundFastRange: [0, 49],
        rideHeightFrontRange: [50, 80],
        rideHeightRearRange: [65, 90],
        rideHeightFrontRange_n24h: [70, 90],
        rideHeightRearRange_n24h: [70, 90],
        rearWingRange: [1, 16],
        splitterRange: [1, 1],
        antirollBarFrontRange: [1, 5],
        antirollBarRearRange: [1, 5]
      },
      mclaren_720s_gt3: {
        ...commonConfig,
        fullName: "McLaren 720S GT3",
        year: 2019,
        category: "gt3",
        tyrePressureRange: [20.3, 35],
        toeFrontRange: [-0.48, 0.44],
        toeRearRange: [-0.1, 0.4],
        camberFrontRange: [-4, -1.5],
        camberRearRange: [-3.5, -1],
        casterArr: [5.3, 5.6, 5.8, 6, 6.3, 6.5, 6.8, 7, 7.3, 7.5, 7.8, 8],
        eCUMapRange: [1, 13],
        brakeBiasRange: [47, 68],
        brakeBiasStep: 0.2,
        steerRatioRange: [11, 17],
        wheelRatesFront: [
          118e3,
          134e3,
          15e4,
          166e3,
          182e3,
          198e3,
          214e3,
          23e4
        ],
        wheelRatesRear: [
          114e3,
          128e3,
          142e3,
          156e3,
          17e4,
          184e3,
          198e3,
          212e3
        ],
        bumpStopRateRange: [300, 2500],
        bumpStopRateStep: 100,
        bumpStopWindowFrontRange: [0, 40],
        bumpStopWindowRearRange: [0, 65],
        preloadRange: [20, 160],
        bumpSlowRange: [0, 40],
        reboundSlowRange: [0, 40],
        bumpFastRange: [0, 49],
        reboundFastRange: [0, 49],
        rideHeightFrontRange: [50, 80],
        rideHeightRearRange: [64, 105],
        rideHeightFrontRange_n24h: [70, 90],
        rideHeightRearRange_n24h: [70, 90],
        rearWingRange: [1, 8],
        splitterRange: [0, 0],
        antirollBarFrontRange: [1, 5],
        antirollBarRearRange: [1, 7]
      },
      mclaren_720s_gt3_evo: {
        ...commonConfig,
        fullName: "McLaren 720S GT3 Evo",
        year: 2023,
        category: "gt3",
        tyrePressureRange: [20.3, 35],
        toeFrontRange: [-0.48, 0.44],
        toeRearRange: [-0.1, 0.4],
        camberFrontRange: [-4, -1.5],
        camberRearRange: [-3.5, -1],
        casterArr: [
          5.3,
          5.6,
          5.8,
          6,
          6.3,
          6.5,
          6.8,
          7,
          7.3,
          7.5,
          7.8,
          8,
          8.2,
          8.5,
          8.7,
          9,
          9.2,
          9.4,
          9.7,
          9.9,
          10.2,
          10.4,
          10.7,
          10.9,
          11.1,
          11.4,
          11.6,
          11.8,
          12.1,
          12.3,
          12.6,
          12.8,
          13,
          13.3,
          13.5,
          13.7,
          14,
          14.2,
          14.4,
          14.7,
          14.9,
          15.1,
          15.4,
          15.6,
          15.8,
          16,
          16.3
        ],
        eCUMapRange: [1, 13],
        brakeBiasRange: [47, 68],
        brakeBiasStep: 0.2,
        steerRatioRange: [11, 17],
        wheelRatesFront: [
          118e3,
          134e3,
          15e4,
          166e3,
          182e3,
          198e3,
          214e3,
          23e4
        ],
        wheelRatesRear: [
          83e3,
          97e3,
          111e3,
          125e3,
          139e3,
          153e3,
          167e3,
          181e3,
          195e3,
          209e3
        ],
        bumpStopRateRange: [300, 2500],
        bumpStopRateStep: 100,
        bumpStopWindowFrontRange: [0, 40],
        bumpStopWindowRearRange: [0, 30],
        preloadRange: [20, 160],
        bumpSlowRange: [0, 40],
        reboundSlowRange: [0, 40],
        bumpFastRange: [0, 39],
        reboundFastRange: [0, 39],
        rideHeightFrontRange: [50, 80],
        rideHeightRearRange: [64, 105],
        rideHeightFrontRange_n24h: [70, 90],
        rideHeightRearRange_n24h: [70, 90],
        rearWingRange: [1, 12],
        splitterRange: [0, 0],
        antirollBarFrontRange: [1, 5],
        antirollBarRearRange: [1, 7]
      },
      mercedes_amg_gt3_evo: {
        ...commonConfig,
        fullName: "Mercedes-AMG GT3",
        year: 2020,
        category: "gt3",
        tyrePressureRange: [20.3, 35],
        toeFrontRange: [-0.4, 0.4],
        toeRearRange: [-0.4, 0.4],
        camberFrontRange: [-4, -1.5],
        camberRearRange: [-3.5, -1],
        casterArr: [
          6,
          6.2,
          6.4,
          6.6,
          6.7,
          6.9,
          7.1,
          7.3,
          7.5,
          7.7,
          7.9,
          8.1,
          8.2,
          8.4,
          8.6,
          8.8,
          9,
          9.2,
          9.4,
          9.5,
          9.7,
          9.9,
          10.1,
          10.3,
          10.5,
          10.7,
          10.8,
          11,
          11.2,
          11.4,
          11.6,
          11.8,
          11.9,
          12.1,
          12.3,
          12.5,
          12.7,
          12.8,
          13,
          13.2,
          13.4,
          13.6,
          13.7,
          13.9,
          14.1
        ],
        eCUMapRange: [1, 3],
        brakeBiasRange: [50, 71],
        brakeBiasStep: 0.2,
        steerRatioRange: [11, 17],
        wheelRatesFront: [13e4, 143e3, 155e3, 171e3, 187e3, 202e3],
        wheelRatesRear: [
          71e3,
          83e3,
          95e3,
          107e3,
          119e3,
          131e3,
          155e3,
          169500,
          183600,
          198e3,
          212e3
        ],
        bumpStopRateRange: [300, 2500],
        bumpStopRateStep: 100,
        bumpStopWindowFrontRange: [0, 31],
        bumpStopWindowRearRange: [0, 72],
        preloadRange: [20, 300],
        bumpSlowRange: [0, 11],
        reboundSlowRange: [0, 11],
        bumpFastRange: [0, 12],
        reboundFastRange: [0, 12],
        rideHeightFrontRange: [50, 88],
        rideHeightRearRange: [67, 90],
        rideHeightFrontRange_n24h: [70, 90],
        rideHeightRearRange_n24h: [70, 90],
        rearWingRange: [1, 11],
        splitterRange: [1, 11],
        antirollBarFrontRange: [1, 9],
        antirollBarRearRange: [1, 7]
      },
      nissan_gt_r_gt3_2018: {
        ...commonConfig,
        fullName: "Nissan GT-R Nismo GT3",
        year: 2018,
        category: "gt3",
        tyrePressureRange: [20.3, 35],
        toeFrontRange: [-0.2, 0.2],
        toeRearRange: [0, 0.31],
        camberFrontRange: [-4, -1.5],
        camberRearRange: [-3.5, -1],
        casterArr: [
          12.5,
          12.6,
          12.8,
          13,
          13.2,
          13.4,
          13.6,
          13.8,
          13.9,
          14.1,
          14.3,
          14.5,
          14.7,
          14.9,
          15,
          15.2,
          15.4,
          15.6,
          15.8,
          16,
          16.1,
          16.3,
          16.5,
          16.7,
          16.9,
          17,
          17.2,
          17.4,
          17.6,
          17.8,
          17.9,
          18.1,
          18.3,
          18.5,
          18.6,
          18.8,
          18.9,
          19,
          19.2,
          19.3,
          19.5,
          19.7
        ],
        eCUMapRange: [1, 4],
        brakeBiasRange: [47.5, 67],
        brakeBiasStep: 0.3,
        steerRatioRange: [12, 17],
        wheelRatesFront: [136e3, 146e3, 156e3, 166e3, 176e3, 186e3],
        wheelRatesRear: [96e3, 106e3, 116e3, 126e3, 136e3, 146e3],
        bumpStopRateRange: [300, 2500],
        bumpStopRateStep: 100,
        bumpStopWindowFrontRange: [0, 37],
        bumpStopWindowRearRange: [0, 56],
        preloadRange: [20, 160],
        bumpSlowRange: [0, 40],
        reboundSlowRange: [0, 40],
        bumpFastRange: [0, 49],
        reboundFastRange: [0, 49],
        rideHeightFrontRange: [55, 70],
        rideHeightRearRange: [55, 80],
        rideHeightFrontRange_n24h: [70, 90],
        rideHeightRearRange_n24h: [70, 90],
        rearWingRange: [0, 4],
        splitterRange: [0, 0],
        antirollBarFrontRange: [1, 5],
        antirollBarRearRange: [1, 5]
      },
      porsche_991ii_gt3_r: {
        ...commonConfig,
        fullName: "Porsche 991II GT3 R",
        year: 2019,
        category: "gt3",
        tyrePressureRange: [20.3, 35],
        toeFrontRange: [-0.4, 0.4],
        toeRearRange: [-0.4, 0.4],
        camberFrontRange: [-4, -1.5],
        camberRearRange: [-3.5, -1],
        casterArr: [
          4.4,
          4.6,
          4.8,
          5.1,
          5.3,
          5.5,
          5.7,
          5.9,
          6.1,
          6.3,
          6.5,
          6.7,
          6.9,
          7.1,
          7.3,
          7.5,
          7.7,
          7.8,
          8,
          8.2,
          8.4,
          8.6,
          8.8,
          9,
          9.2,
          9.4,
          9.6,
          9.8,
          10,
          10.2,
          10.4,
          10.6,
          10.8,
          11,
          11.2,
          11.4,
          11.6,
          11.8,
          12,
          12.2,
          12.4
        ],
        casterRange: [4.4, 12.4],
        casterStep: 0.2,
        eCUMapRange: [1, 10],
        brakeBiasRange: [43, 64],
        brakeBiasStep: 0.2,
        steerRatioRange: [11, 17],
        wheelRatesFront: [
          100500,
          11e4,
          114e3,
          119e3,
          127e3,
          137e3,
          141500,
          146e3,
          155e3,
          173500
        ],
        wheelRatesRear: [
          137e3,
          149500,
          156e3,
          162e3,
          174500,
          187e3,
          193e3,
          199500,
          212e3,
          237e3
        ],
        bumpStopRateRange: [300, 2500],
        bumpStopRateStep: 100,
        bumpStopWindowFrontRange: [0, 50],
        bumpStopWindowRearRange: [0, 50],
        preloadRange: [20, 300],
        bumpSlowRange: [0, 17],
        reboundSlowRange: [0, 17],
        bumpFastRange: [0, 12],
        reboundFastRange: [0, 12],
        rideHeightFrontRange: [53, 85],
        rideHeightRearRange: [55, 90],
        rideHeightFrontRange_n24h: [70, 90],
        rideHeightRearRange_n24h: [70, 90],
        rearWingRange: [0, 12],
        splitterRange: [0, 6],
        antirollBarFrontRange: [1, 5],
        antirollBarRearRange: [1, 5]
      },
      porsche_992_gt3_r: {
        ...commonConfig,
        fullName: "Porsche 992 GT3 R",
        year: 2023,
        category: "gt3",
        tyrePressureRange: [20.3, 35],
        toeFrontRange: [-0.4, 0.4],
        toeRearRange: [-0.4, 0.4],
        camberFrontRange: [-4, -1.5],
        camberRearRange: [-3.5, -1],
        casterArr: [
          6.5,
          6.7,
          6.9,
          7.1,
          7.3,
          7.5,
          7.7,
          7.8,
          8,
          8.2,
          8.4,
          8.6,
          8.8,
          9,
          9.2,
          9.4,
          9.6,
          9.8,
          10,
          10.2,
          10.4,
          10.6,
          10.8,
          11,
          11.2,
          11.4,
          11.6,
          11.8,
          12,
          12.2,
          12.4
        ],
        casterRange: [6.5, 12.4],
        casterStep: 0.2,
        eCUMapRange: [1, 10],
        brakeBiasRange: [43, 64],
        brakeBiasStep: 0.2,
        steerRatioRange: [11, 17],
        wheelRatesFront: [
          100500,
          11e4,
          114e3,
          119e3,
          127e3,
          137e3,
          141500,
          146e3,
          155e3,
          173500
        ],
        wheelRatesRear: [
          137e3,
          149500,
          156e3,
          162e3,
          174500,
          187e3,
          193e3,
          199500,
          212e3,
          237e3
        ],
        bumpStopRateRange: [300, 2500],
        bumpStopRateStep: 100,
        bumpStopWindowFrontRange: [0, 49],
        bumpStopWindowRearRange: [0, 50],
        preloadRange: [20, 300],
        bumpSlowRange: [0, 17],
        reboundSlowRange: [0, 17],
        bumpFastRange: [0, 12],
        reboundFastRange: [0, 12],
        rideHeightFrontRange: [53, 85],
        rideHeightRearRange: [55, 90],
        rideHeightFrontRange_n24h: [70, 90],
        rideHeightRearRange_n24h: [70, 90],
        rearWingRange: [0, 12],
        splitterRange: [0, 0],
        antirollBarFrontRange: [1, 5],
        antirollBarRearRange: [1, 5]
      },
      porsche_718_cayman_gt4_mr: {
        ...commonConfig,
        fullName: "Porsche 718 Cayman GT4 Clubsport",
        year: 2019,
        category: "gt4",
        tyrePressureRange: [17, 35],
        toeFrontRange: [-0.4, 0.4],
        toeRearRange: [-0.4, 0.4],
        camberFrontRange: [-5, -2.5],
        camberRearRange: [-5, -1.5],
        casterArr: [
          7.3,
          7.4,
          7.5,
          7.6,
          7.7,
          7.8,
          7.9,
          8,
          8.1,
          8.2,
          8.3,
          8.4,
          8.5,
          8.6,
          8.7,
          8.8,
          8.9,
          9,
          9.1,
          9.2,
          9.3,
          9.4,
          9.5,
          9.6,
          9.7,
          9.8,
          9.9,
          10,
          10.1,
          10.2,
          10.3
        ],
        casterRange: [4.4, 12.4],
        casterStep: 0.2,
        eCUMapRange: [1, 1],
        brakeBiasRange: [45, 60],
        brakeBiasStep: 0.2,
        steerRatioRange: [15, 20],
        wheelRatesFront: [99e3, 108e3, 114e3, 116e3, 124e3, 173500],
        wheelRatesRear: [91e3, 99e3, 108e3, 116e3, 124e3],
        bumpStopRateRange: [300, 1e3],
        bumpStopRateStep: 100,
        bumpStopWindowFrontRange: [0, 0],
        bumpStopWindowRearRange: [0, 0],
        preloadRange: [10, 80],
        bumpSlowRange: [0, 17],
        reboundSlowRange: [0, 17],
        bumpFastRange: [0, 16],
        reboundFastRange: [0, 16],
        rideHeightFrontRange: [111, 150],
        rideHeightRearRange: [99, 150],
        rideHeightFrontRange_n24h: [106, 150],
        rideHeightRearRange_n24h: [94, 150],
        rearWingRange: [0, 4],
        splitterRange: [0, 5],
        antirollBarFrontRange: [1, 4],
        antirollBarRearRange: [1, 4]
      },
      porsche_991ii_gt3_cup: {
        ...commonConfig,
        fullName: "Porsche 991II GT3 Cup",
        year: 2017,
        category: "cup",
        tyrePressureRange: [20.3, 35],
        toeFrontRange: [-0.4, 0.4],
        toeRearRange: [-0.4, 0.4],
        camberFrontRange: [-6.5, -2.5],
        camberRearRange: [-5, -1.5],
        casterArr: [
          7.3,
          7.4,
          7.5,
          7.6,
          7.7,
          7.8,
          7.9,
          8,
          8.1,
          8.2,
          8.3,
          8.4,
          8.5,
          8.6,
          8.7,
          8.8,
          8.9,
          9,
          9.1,
          9.2,
          9.3,
          9.4,
          9.5,
          9.6,
          9.7,
          9.8,
          9.9,
          10,
          10.1,
          10.2,
          10.3
        ],
        eCUMapRange: [1, 1],
        brakeBiasRange: [50, 65],
        brakeBiasStep: 0.2,
        steerRatioRange: [11, 17],
        wheelRatesFront: [0, 1, 2, 3],
        wheelRatesRear: [0, 1, 2, 3],
        bumpStopRateRange: [1e3, 1e3],
        bumpStopRateStep: 1,
        bumpStopWindowFrontRange: [0, 120],
        bumpStopWindowRearRange: [0, 200],
        preloadRange: [0, 0],
        bumpSlowRange: [0, 11],
        reboundSlowRange: [0, 11],
        bumpFastRange: [0, 12],
        reboundFastRange: [0, 12],
        rideHeightFrontRange: [60, 90],
        rideHeightRearRange: [80, 120],
        rideHeightFrontRange_n24h: [60, 90],
        rideHeightRearRange_n24h: [80, 120],
        rearWingRange: [1, 10],
        splitterRange: [0, 0],
        antirollBarFrontRange: [1, 3],
        antirollBarRearRange: [1, 3]
      },
      porsche_992_gt3_cup: {
        ...commonConfig,
        fullName: "Porsche 992 GT3 Cup",
        year: 2021,
        category: "cup",
        tyrePressureRange: [20.3, 35],
        toeFrontRange: [-0.4, 0.4],
        toeRearRange: [-0.4, 0.4],
        camberFrontRange: [-5, -2.5],
        camberRearRange: [-4.4, -1.5],
        casterArr: [14.8],
        eCUMapRange: [1, 2],
        brakeBiasRange: [50, 65],
        brakeBiasStep: 0.2,
        steerRatioRange: [11, 17],
        wheelRatesFront: [1, 1],
        wheelRatesRear: [1, 1],
        bumpStopRateRange: [1, 1],
        bumpStopRateStep: 1,
        bumpStopWindowFrontRange: [1, 1],
        bumpStopWindowRearRange: [1, 1],
        bumpSlowRange: [1, 1],
        reboundSlowRange: [1, 1],
        bumpFastRange: [1, 1],
        reboundFastRange: [1, 1],
        preloadRange: [1, 1],
        rideHeightFrontRange: [72, 90],
        rideHeightRearRange: [106, 125],
        rideHeightFrontRange_n24h: [72, 90],
        rideHeightRearRange_n24h: [106, 125],
        rearWingRange: [1, 11],
        splitterRange: [0, 6],
        antirollBarFrontRange: [1, 3],
        antirollBarRearRange: [1, 3]
      },
      lamborghini_huracan_st_evo2: {
        ...commonConfig,
        fullName: "Lamborghini Huracan ST EVO2",
        year: 2021,
        category: "st",
        tyrePressureRange: [20.3, 35],
        toeFrontRange: [-0.4, 0.4],
        toeRearRange: [-0.4, 0.4],
        camberFrontRange: [-3, -0.5],
        camberRearRange: [-3.5, -0.5],
        casterArr: [
          10.7,
          10.9,
          11.1,
          11.3,
          11.5,
          11.7,
          11.9,
          12.1,
          12.3,
          12.5,
          12.7,
          12.9,
          13.1,
          13.3,
          13.5,
          13.7,
          13.9,
          14.1,
          14.3,
          14.5,
          14.7,
          14.9,
          15.1,
          15.3,
          15.5,
          15.7,
          15.9,
          16.1,
          16.3,
          16.5,
          16.7,
          16.8,
          17,
          17.2,
          17.4
        ],
        eCUMapRange: [1, 8],
        brakeBiasRange: [50, 71],
        brakeBiasStep: 0.2,
        steerRatioRange: [10, 15],
        wheelRatesFront: [121e3, 144e3, 167e3, 19e4, 201e3, 212e3],
        wheelRatesRear: [117e3, 136e3, 154e3, 164e3, 173e3, 191e3],
        bumpStopRateRange: [300, 600],
        bumpStopRateStep: 100,
        bumpStopWindowFrontRange: [0, 30],
        bumpStopWindowRearRange: [0, 72],
        preloadRange: [20, 300],
        bumpSlowRange: [1, 36],
        reboundSlowRange: [1, 36],
        bumpFastRange: [1, 1],
        reboundFastRange: [1, 1],
        rideHeightFrontRange: [54, 80],
        rideHeightRearRange: [54, 90],
        rideHeightFrontRange_n24h: [65, 100],
        rideHeightRearRange_n24h: [65, 110],
        rearWingRange: [0, 19],
        splitterRange: [0, 0],
        antirollBarFrontRange: [1, 5],
        antirollBarRearRange: [1, 5]
      },
      ferrari_488_challenge_evo: {
        ...commonConfig,
        fullName: "Ferrari 488 Challenge Evo",
        year: 2020,
        category: "chl",
        tyrePressureRange: [17, 35],
        toeFrontRange: [-0.4, 0.4],
        toeRearRange: [-0.4, 0.4],
        camberFrontRange: [-4.4, -1.5],
        camberRearRange: [-3.3, -1],
        casterArr: [
          5,
          5.1,
          5.3,
          5.5,
          5.6,
          5.8,
          6,
          6.1,
          6.3,
          6.5,
          6.6,
          6.8,
          7,
          7.1,
          7.3,
          7.5,
          7.6,
          7.8,
          8,
          8.1,
          8.3,
          8.5,
          8.6,
          8.8,
          9,
          9.1,
          9.3,
          9.5,
          9.6,
          9.8,
          9.9,
          10.1,
          10.3,
          10.4,
          10.6,
          10.8,
          10.9,
          11.1,
          11.2,
          11.4,
          11.6,
          11.7,
          11.9,
          12.1,
          12.2,
          12.4,
          12.5,
          12.7,
          12.9,
          13,
          13.2,
          13.3,
          13.5,
          13.7,
          13.8,
          14,
          14.1,
          14.3,
          14.4,
          14.6,
          14.8,
          14.9,
          15.1,
          15.2,
          15.4,
          15.5,
          15.7,
          15.9,
          16,
          16.2,
          16.3,
          16.5,
          16.6,
          16.8,
          16.9,
          17.1,
          17.3,
          17.4,
          17.6,
          17.7,
          17.9,
          18,
          18.2,
          18.3,
          18.5,
          18.6,
          18.8,
          18.9,
          19.1,
          19.2,
          19.4,
          19.5,
          19.7,
          19.8,
          20,
          20.1,
          20.3,
          20.4,
          20.6
        ],
        eCUMapRange: [1, 1],
        brakeBiasRange: [51, 51],
        brakeBiasStep: 0.2,
        steerRatioRange: [10, 17],
        wheelRatesFront: [151e3, 163800],
        wheelRatesRear: [141e3, 155e3],
        bumpStopRateRange: [0, 0],
        bumpStopRateStep: 0,
        bumpStopWindowFrontRange: [0, 0],
        bumpStopWindowRearRange: [0, 0],
        bumpStopWindowStep: 0,
        preloadRange: [0, 0],
        preloadStep: 0,
        bumpSlowRange: [0, 11],
        reboundSlowRange: [0, 11],
        bumpFastRange: [0, 0],
        reboundFastRange: [0, 0],
        rideHeightFrontRange: [59, 70],
        rideHeightRearRange: [103, 110],
        rideHeightFrontRange_n24h: [59, 70],
        rideHeightRearRange_n24h: [103, 110],
        rearWingRange: [0, 6],
        splitterRange: [1, 2],
        antirollBarFrontRange: [1, 5],
        antirollBarRearRange: [1, 5]
      },
      bmw_m2_cs_racing: {
        ...commonConfig,
        fullName: "BMW M2 CS Racing",
        year: 2020,
        category: "tcx",
        tyrePressureRange: [17, 35],
        toeFrontRange: [-0.2, 0.2],
        toeRearRange: [0, 0.31],
        camberFrontRange: [-5, -3],
        camberRearRange: [-3.5, -2],
        casterArr: [8.5],
        eCUMapRange: [1, 1],
        brakeBiasRange: [56, 56],
        brakeBiasStep: 0.2,
        steerRatioRange: [10, 17],
        wheelRatesFront: [162e3, 18e4, 198e3],
        wheelRatesRear: [103e3, 117e3, 131e3],
        bumpStopRateRange: [300, 1e3],
        bumpStopRateStep: 100,
        bumpStopWindowFrontRange: [0, 48],
        bumpStopWindowRearRange: [0, 40],
        preloadRange: [20, 20],
        bumpSlowRange: [1, 20],
        reboundSlowRange: [1, 20],
        bumpFastRange: [0, 0],
        reboundFastRange: [0, 0],
        rideHeightFrontRange: [125, 140],
        rideHeightRearRange: [125, 140],
        rideHeightFrontRange_n24h: [125, 140],
        rideHeightRearRange_n24h: [125, 140],
        rearWingRange: [1, 5],
        splitterRange: [0, 0],
        antirollBarFrontRange: [1, 3],
        antirollBarRearRange: [1, 3]
      },
      amr_v12_vantage_gt3: {
        ...commonConfig,
        fullName: "AMR V12 Vantage GT3",
        year: 2013,
        category: "gt3",
        tyrePressureRange: [20.3, 35],
        toeFrontRange: [-0.4, 0.4],
        toeRearRange: [-0.4, 0.4],
        camberFrontRange: [-4, -1.5],
        camberRearRange: [-3.5, -1],
        casterArr: [
          8.3,
          8.52,
          8.74,
          8.96,
          9.18,
          9.4,
          9.62,
          9.84,
          10.06,
          10.28,
          10.5,
          10.72,
          10.94,
          11.16,
          11.38,
          11.6,
          11.82,
          12.04,
          12.26,
          12.48,
          12.7,
          12.92,
          13.14,
          13.36,
          13.58,
          13.8,
          14.02,
          14.24,
          14.46,
          14.68,
          14.9
        ],
        eCUMapRange: [1, 8],
        brakeBiasRange: [57, 75],
        brakeBiasStep: 0.2,
        steerRatioRange: [14, 18],
        wheelRatesFront: [
          115e3,
          12e4,
          125e3,
          13e4,
          135e3,
          14e4,
          145e3,
          15e4,
          155e3,
          16e4,
          165e3,
          17e4,
          175e3,
          18e4,
          185e3
        ],
        wheelRatesRear: [
          95e3,
          1e5,
          105e3,
          11e4,
          115e3,
          12e4,
          125e3,
          13e4,
          135e3,
          14e4,
          145e3,
          15e4,
          155e3,
          16e4,
          165e3,
          17e4,
          175e3,
          18e4,
          185e3,
          19e4,
          195e3
        ],
        bumpStopRateRange: [300, 2500],
        bumpStopRateStep: 100,
        bumpStopWindowFrontRange: [0, 50],
        bumpStopWindowRearRange: [0, 80],
        preloadRange: [20, 300],
        bumpSlowRange: [0, 40],
        reboundSlowRange: [0, 40],
        bumpFastRange: [0, 49],
        reboundFastRange: [0, 49],
        rideHeightFrontRange: [55, 90],
        rideHeightRearRange: [55, 100],
        rideHeightFrontRange_n24h: [70, 90],
        rideHeightRearRange_n24h: [70, 100],
        rearWingRange: [0, 10],
        splitterRange: [0, 1],
        antirollBarFrontRange: [1, 5],
        antirollBarRearRange: [1, 5]
      },
      audi_r8_lms: {
        ...commonConfig,
        fullName: "Audi R8 LMS",
        year: 2015,
        category: "gt3",
        tyrePressureRange: [20.3, 35],
        toeFrontRange: [-0.4, 0.4],
        toeRearRange: [-0.4, 0.4],
        camberFrontRange: [-4, -1.5],
        camberRearRange: [-3.5, -1],
        casterArr: [
          8.8,
          9.1,
          9.3,
          9.6,
          9.8,
          10,
          10.3,
          10.5,
          10.8,
          11,
          11.2,
          11.5,
          11.7,
          11.9,
          12.2,
          12.4,
          12.6,
          12.9,
          13.1,
          13.3,
          13.6,
          13.8,
          14,
          14.3,
          14.5,
          14.7,
          15,
          15.2,
          15.4,
          15.7,
          15.9,
          16.1,
          16.3,
          16.6,
          16.8
        ],
        eCUMapRange: [1, 8],
        brakeBiasRange: [50, 71],
        brakeBiasStep: 0.2,
        steerRatioRange: [12, 18],
        wheelRatesFront: [112e3, 132e3, 153e3, 174e3, 185e3, 195e3],
        wheelRatesRear: [124e3, 144e3, 163e3, 173e3, 183e3, 202e3],
        bumpStopRateRange: [300, 2500],
        bumpStopRateStep: 100,
        bumpStopWindowFrontRange: [0, 32],
        bumpStopWindowRearRange: [0, 72],
        preloadRange: [20, 300],
        bumpSlowRange: [0, 40],
        reboundSlowRange: [0, 40],
        bumpFastRange: [0, 49],
        reboundFastRange: [0, 49],
        rideHeightFrontRange: [54, 80],
        rideHeightRearRange: [54, 90],
        rideHeightFrontRange_n24h: [70, 90],
        rideHeightRearRange_n24h: [70, 100],
        rearWingRange: [0, 5],
        splitterRange: [0, 0],
        antirollBarFrontRange: [1, 5],
        antirollBarRearRange: [1, 5]
      },
      bentley_continental_gt3_2016: {
        ...commonConfig,
        fullName: "Bentley Continental GT3 2016",
        year: 2016,
        category: "gt3",
        tyrePressureRange: [20.3, 35],
        toeFrontRange: [-0.4, 0.4],
        toeRearRange: [-0.4, 0.4],
        camberFrontRange: [-4, -1.5],
        camberRearRange: [-3.5, -1],
        casterArr: [
          8.3,
          8.5,
          8.8,
          9,
          9.2,
          9.5,
          9.7,
          10,
          10.2,
          10.5,
          10.7,
          10.9,
          11.2,
          11.4,
          11.7,
          11.9,
          12.1,
          12.4,
          12.6,
          12.9,
          13.1,
          13.3,
          13.6,
          13.8,
          14,
          14.3,
          14.5,
          14.8,
          15,
          15.2,
          15.5
        ],
        eCUMapRange: [1, 8],
        brakeBiasRange: [57, 78],
        brakeBiasStep: 0.2,
        steerRatioRange: [10, 15],
        wheelRatesFront: [
          115e3,
          12e4,
          125e3,
          13e4,
          135e3,
          14e4,
          145e3,
          15e4,
          155e3,
          16e4,
          165e3,
          17e4,
          175e3,
          18e4,
          185e3
        ],
        wheelRatesRear: [
          95e3,
          1e5,
          105e3,
          11e4,
          115e3,
          12e4,
          125e3,
          13e4,
          135e3,
          14e4,
          145e3,
          15e4,
          155e3,
          16e4,
          165e3,
          175e3,
          18e4,
          185e3,
          19e4,
          195e3
        ],
        bumpStopRateRange: [300, 2500],
        bumpStopRateStep: 100,
        bumpStopWindowFrontRange: [0, 30],
        bumpStopWindowRearRange: [0, 58],
        preloadRange: [20, 300],
        bumpSlowRange: [0, 40],
        reboundSlowRange: [0, 40],
        bumpFastRange: [0, 49],
        reboundFastRange: [0, 49],
        rideHeightFrontRange: [54, 80],
        rideHeightRearRange: [54, 90],
        rideHeightFrontRange_n24h: [70, 90],
        rideHeightRearRange_n24h: [70, 100],
        rearWingRange: [0, 10],
        splitterRange: [0, 0],
        antirollBarFrontRange: [1, 5],
        antirollBarRearRange: [1, 5]
      },
      ferrari_488_gt3: {
        ...commonConfig,
        fullName: "Ferrari 488 GT3",
        year: 2015,
        category: "gt3",
        tyrePressureRange: [20.3, 35],
        toeFrontRange: [-0.4, 0.4],
        toeRearRange: [-0.4, 0.4],
        camberFrontRange: [-4, -1.5],
        camberRearRange: [-3.5, -1],
        casterArr: [
          5,
          5.1,
          5.3,
          5.5,
          5.6,
          5.8,
          6,
          6.1,
          6.3,
          6.5,
          6.6,
          6.8,
          7,
          7.1,
          7.3,
          7.5,
          7.6,
          7.8,
          8,
          8.1,
          8.3,
          8.5,
          8.6,
          8.8,
          9,
          9.1,
          9.3,
          9.5,
          9.6,
          9.8,
          9.9,
          10.1,
          10.3,
          10.4,
          10.6,
          10.8,
          10.9,
          11.1,
          11.2,
          11.4,
          11.6,
          11.7,
          11.9,
          12.1,
          12.2,
          12.4,
          12.5,
          12.7,
          12.9,
          13,
          13.2,
          13.3,
          13.5,
          13.7,
          13.8,
          14,
          14.1,
          14.3,
          14.4,
          14.6,
          14.8,
          14.9,
          15.1,
          15.2,
          15.4,
          15.5,
          15.7,
          15.9,
          16,
          16.2,
          16.3,
          16.5,
          16.6,
          16.8,
          16.9,
          17.1,
          17.3,
          17.4,
          17.6,
          17.7,
          17.9,
          18,
          18.2,
          18.3,
          18.5,
          18.6,
          18.8,
          18.9,
          19.1,
          19.2,
          19.4,
          19.5,
          19.7,
          19.8,
          20,
          20.1,
          20.3,
          20.4,
          20.6
        ],
        eCUMapRange: [1, 12],
        brakeBiasRange: [47, 68],
        brakeBiasStep: 0.2,
        steerRatioRange: [10, 17],
        wheelRatesFront: [
          94e3,
          101e3,
          107e3,
          113e3,
          12e4,
          126e3,
          138600,
          151e3,
          163800,
          176e3,
          189e3
        ],
        wheelRatesRear: [
          106e3,
          113e3,
          12e4,
          127e3,
          134e3,
          141e3,
          155e3,
          169500,
          183600,
          198e3,
          212e3
        ],
        bumpStopRateRange: [300, 2500],
        bumpStopRateStep: 100,
        bumpStopWindowFrontRange: [0, 19],
        bumpStopWindowRearRange: [0, 60],
        preloadRange: [20, 300],
        bumpSlowRange: [0, 11],
        reboundSlowRange: [0, 11],
        bumpFastRange: [0, 12],
        reboundFastRange: [0, 12],
        rideHeightFrontRange: [55, 80],
        rideHeightRearRange: [55, 80],
        rideHeightFrontRange_n24h: [70, 100],
        rideHeightRearRange_n24h: [70, 100],
        rearWingRange: [0, 14],
        splitterRange: [0, 0],
        antirollBarFrontRange: [1, 10],
        antirollBarRearRange: [1, 10]
      },
      honda_nsx_gt3: {
        ...commonConfig,
        fullName: "Honda NSX GT3",
        year: 2017,
        category: "gt3",
        tyrePressureRange: [20.3, 35],
        toeFrontRange: [-0.4, 0.4],
        toeRearRange: [-0.4, 0.4],
        camberFrontRange: [-4, -1.5],
        camberRearRange: [-3.5, -1],
        casterArr: [
          8.8,
          9,
          9.2,
          9.4,
          9.6,
          9.8,
          10,
          10.2,
          10.4,
          10.6,
          10.8,
          10.9,
          11.1,
          11.3,
          11.5,
          11.7,
          11.9,
          12.1,
          12.3,
          12.4,
          12.6,
          12.8,
          13,
          13.2,
          13.4,
          13.6,
          13.8,
          13.9,
          14.1,
          14.3,
          14.5,
          14.7,
          14.9,
          15,
          15.2
        ],
        eCUMapRange: [1, 8],
        brakeBiasRange: [50, 71],
        brakeBiasStep: 0.2,
        steerRatioRange: [10, 15],
        wheelRatesFront: [
          115e3,
          124e3,
          133e3,
          142e3,
          151e3,
          16e4,
          169e3,
          178e3,
          187e3,
          196e3
        ],
        wheelRatesRear: [
          115e3,
          124e3,
          133e3,
          142e3,
          151e3,
          16e4,
          169e3,
          178e3,
          187e3,
          196e3,
          205e3
        ],
        bumpStopRateRange: [200, 600],
        bumpStopRateStep: 50,
        bumpStopWindowFrontRange: [0, 35],
        bumpStopWindowRearRange: [0, 72],
        preloadRange: [20, 300],
        bumpSlowRange: [0, 16],
        reboundSlowRange: [0, 16],
        bumpFastRange: [0, 15],
        reboundFastRange: [0, 15],
        rideHeightFrontRange: [54, 80],
        rideHeightRearRange: [54, 90],
        rideHeightFrontRange_n24h: [70, 90],
        rideHeightRearRange_n24h: [70, 100],
        rearWingRange: [1, 12],
        splitterRange: [0, 0],
        antirollBarFrontRange: [1, 5],
        antirollBarRearRange: [1, 5]
      },
      jaguar_g3: {
        ...commonConfig,
        fullName: "Emil Frey Jaguar G3",
        year: 2012,
        category: "gt3",
        tyrePressureRange: [20.3, 35],
        toeFrontRange: [-0.4, 0.4],
        toeRearRange: [-0.4, 0.4],
        camberFrontRange: [-4, -1.5],
        camberRearRange: [-3.5, -1],
        casterArr: [
          4,
          4.2,
          4.4,
          4.6,
          4.7,
          4.9,
          5.1,
          5.3,
          5.5,
          5.6,
          5.8,
          6,
          6.2,
          6.4,
          6.6,
          6.7,
          6.9,
          7.1,
          7.3,
          7.5,
          7.7,
          7.8,
          8,
          8.2,
          8.4,
          8.6,
          8.8,
          8.9,
          9.1,
          9.3,
          9.5
        ],
        eCUMapRange: [1, 8],
        brakeBiasRange: [57, 75],
        brakeBiasStep: 0.2,
        steerRatioRange: [10, 15],
        wheelRatesFront: [
          1e5,
          105e3,
          11e4,
          115e3,
          12e4,
          125e3,
          13e4,
          135e3,
          14e4,
          145e3,
          15e4,
          155e3,
          16e4,
          165e3,
          17e4,
          175e3,
          18e4,
          185e3
        ],
        wheelRatesRear: [
          12e4,
          125e3,
          13e4,
          135e3,
          14e4,
          145e3,
          15e4,
          155e3,
          16e4,
          165e3,
          17e4,
          175e3,
          18e4,
          185e3,
          19e4,
          195e3
        ],
        bumpStopRateRange: [300, 2500],
        bumpStopRateStep: 100,
        bumpStopWindowFrontRange: [0, 40],
        bumpStopWindowRearRange: [0, 70],
        preloadRange: [20, 300],
        bumpSlowRange: [0, 40],
        reboundSlowRange: [0, 40],
        bumpFastRange: [0, 49],
        reboundFastRange: [0, 49],
        rideHeightFrontRange: [60, 90],
        rideHeightRearRange: [60, 95],
        rideHeightFrontRange_n24h: [70, 90],
        rideHeightRearRange_n24h: [70, 100],
        rearWingRange: [0, 10],
        splitterRange: [0, 1],
        antirollBarFrontRange: [1, 5],
        antirollBarRearRange: [1, 5]
      },
      lamborghini_gallardo_rex: {
        ...commonConfig,
        fullName: "Reiter Engineering R-EX GT3",
        year: 2017,
        category: "gt3",
        tyrePressureRange: [20.3, 35],
        toeFrontRange: [-0.4, 0.4],
        toeRearRange: [-0.4, 0.4],
        camberFrontRange: [-4, -1.5],
        camberRearRange: [-3.5, -1],
        casterArr: [4.9, 5.6, 6.3, 7, 7.7, 8.5, 9.2, 9.9, 10.6, 11.3, 12],
        eCUMapRange: [1, 8],
        brakeBiasRange: [50, 70],
        brakeBiasStep: 0.2,
        steerRatioRange: [10, 15],
        wheelRatesFront: [
          121e3,
          126e3,
          131e3,
          136e3,
          141e3,
          146e3,
          151e3,
          156e3,
          161e3,
          166e3,
          171e3,
          176e3,
          181e3,
          186e3,
          191e3,
          196e3,
          201e3,
          206e3,
          211e3
        ],
        wheelRatesRear: [
          117e3,
          122e3,
          127e3,
          132e3,
          137e3,
          142e3,
          147e3,
          152e3,
          157e3,
          162e3,
          167e3,
          182e3,
          187e3
        ],
        bumpStopRateRange: [300, 2500],
        bumpStopRateStep: 100,
        bumpStopWindowFrontRange: [0, 40],
        bumpStopWindowRearRange: [0, 60],
        preloadRange: [20, 300],
        bumpSlowRange: [0, 40],
        reboundSlowRange: [0, 40],
        bumpFastRange: [0, 49],
        reboundFastRange: [0, 49],
        rideHeightFrontRange: [54, 80],
        rideHeightRearRange: [54, 90],
        rideHeightFrontRange_n24h: [70, 90],
        rideHeightRearRange_n24h: [70, 100],
        rearWingRange: [0, 10],
        splitterRange: [0, 0],
        antirollBarFrontRange: [1, 5],
        antirollBarRearRange: [1, 5]
      },
      lamborghini_huracan_gt3: {
        ...commonConfig,
        fullName: "Lamborghini Hurac\xE1n GT3",
        year: 2015,
        category: "gt3",
        tyrePressureRange: [20.3, 35],
        toeFrontRange: [-0.4, 0.4],
        toeRearRange: [-0.4, 0.4],
        camberFrontRange: [-4, -1.5],
        camberRearRange: [-3.5, -1],
        casterArr: [
          6.2,
          6.5,
          6.7,
          7,
          7.2,
          7.5,
          7.7,
          8,
          8.2,
          8.5,
          8.7,
          9,
          9.2,
          9.5,
          9.7,
          10,
          10.2,
          10.5,
          10.7,
          11,
          11.2,
          11.5,
          11.7,
          12,
          12.2,
          12.5,
          12.7,
          13,
          13.2,
          13.5,
          13.7,
          14,
          14.2,
          14.5,
          14.7,
          15
        ],
        eCUMapRange: [1, 8],
        brakeBiasRange: [50, 71],
        brakeBiasStep: 0.2,
        steerRatioRange: [10, 16],
        wheelRatesFront: [121e3, 144e3, 167e3, 19e4, 201e3, 212e3],
        wheelRatesRear: [117e3, 136e3, 154e3, 164e3, 173e3, 191e3],
        bumpStopRateRange: [300, 2500],
        bumpStopRateStep: 100,
        bumpStopWindowFrontRange: [0, 32],
        bumpStopWindowRearRange: [0, 72],
        preloadRange: [20, 300],
        bumpSlowRange: [0, 40],
        reboundSlowRange: [0, 40],
        bumpFastRange: [0, 49],
        reboundFastRange: [0, 49],
        rideHeightFrontRange: [54, 80],
        rideHeightRearRange: [54, 90],
        rideHeightFrontRange_n24h: [70, 90],
        rideHeightRearRange_n24h: [70, 100],
        rearWingRange: [0, 10],
        splitterRange: [0, 0],
        antirollBarFrontRange: [1, 5],
        antirollBarRearRange: [1, 5]
      },
      mclaren_650s_gt3: {
        ...commonConfig,
        fullName: "McLaren 650S GT3",
        year: 2015,
        category: "gt3",
        tyrePressureRange: [20.3, 35],
        toeFrontRange: [-0.4, 0.4],
        toeRearRange: [-0.4, 0.4],
        camberFrontRange: [-4, -1.5],
        camberRearRange: [-3.5, -1],
        casterArr: [5.3, 5.5, 5.8, 6, 6.3, 6.5, 6.7, 7, 7.2, 7.5, 7.7, 7.9],
        eCUMapRange: [1, 8],
        brakeBiasRange: [47, 68],
        brakeBiasStep: 0.2,
        steerRatioRange: [11, 17],
        wheelRatesFront: [126e3, 136e3, 146e3, 156e3, 166e3, 176e3],
        wheelRatesRear: [126e3, 136e3, 146e3, 156e3, 166e3, 176e3],
        bumpStopRateRange: [300, 2500],
        bumpStopRateStep: 100,
        bumpStopWindowFrontRange: [0, 30],
        bumpStopWindowRearRange: [0, 60],
        preloadRange: [20, 300],
        bumpSlowRange: [0, 40],
        reboundSlowRange: [0, 40],
        bumpFastRange: [0, 49],
        reboundFastRange: [0, 49],
        rideHeightFrontRange: [56, 80],
        rideHeightRearRange: [56, 90],
        rideHeightFrontRange_n24h: [70, 90],
        rideHeightRearRange_n24h: [70, 100],
        rearWingRange: [0, 10],
        splitterRange: [0, 0],
        antirollBarFrontRange: [1, 5],
        antirollBarRearRange: [1, 5]
      },
      mercedes_amg_gt3: {
        ...commonConfig,
        fullName: "Mercedes-AMG GT3",
        year: 2015,
        category: "gt3",
        tyrePressureRange: [20.3, 35],
        toeFrontRange: [-0.4, 0.4],
        toeRearRange: [-0.4, 0.4],
        camberFrontRange: [-4, -1.5],
        camberRearRange: [-3.5, -1],
        casterArr: [
          6,
          6.2,
          6.4,
          6.6,
          6.7,
          6.9,
          7.1,
          7.3,
          7.5,
          7.7,
          7.9,
          8.1,
          8.2,
          8.4,
          8.6,
          8.8,
          9,
          9.2,
          9.4,
          9.5,
          9.7,
          9.9,
          10.1,
          10.3,
          10.5,
          10.7,
          10.8,
          11,
          11.2,
          11.4,
          11.6,
          11.8,
          11.9,
          12.1,
          12.3,
          12.5,
          12.7,
          12.8,
          13,
          13.2,
          13.4,
          13.6,
          13.7,
          13.9,
          14.1
        ],
        eCUMapRange: [1, 3],
        brakeBiasRange: [50, 71],
        brakeBiasStep: 0.2,
        steerRatioRange: [11, 17],
        wheelRatesFront: [13e4, 143e3, 155e3, 171e3, 187e3, 202e3],
        wheelRatesRear: [
          71e3,
          83e3,
          95e3,
          107e3,
          119e3,
          131e3,
          155e3,
          169500,
          183600,
          198e3,
          212e3
        ],
        bumpStopRateRange: [300, 2500],
        bumpStopRateStep: 100,
        bumpStopWindowFrontRange: [0, 31],
        bumpStopWindowRearRange: [0, 72],
        preloadRange: [20, 300],
        bumpSlowRange: [0, 11],
        reboundSlowRange: [0, 11],
        bumpFastRange: [0, 12],
        reboundFastRange: [0, 12],
        rideHeightFrontRange: [42, 88],
        rideHeightRearRange: [67, 90],
        rideHeightFrontRange_n24h: [70, 90],
        rideHeightRearRange_n24h: [70, 90],
        rearWingRange: [1, 11],
        splitterRange: [1, 11],
        antirollBarFrontRange: [1, 9],
        antirollBarRearRange: [1, 7]
      },
      nissan_gt_r_gt3_2017: {
        ...commonConfig,
        fullName: "Nissan GT-R Nismo GT3 2017",
        year: 2017,
        category: "gt3",
        tyrePressureRange: [20.3, 35],
        toeFrontRange: [-0.2, 0.2],
        toeRearRange: [0, 0.31],
        camberFrontRange: [-4, -1.5],
        camberRearRange: [-3.5, -1],
        casterArr: [
          6,
          6.2,
          6.4,
          6.6,
          6.8,
          7,
          7.2,
          7.3,
          7.5,
          7.7,
          7.9,
          8.1,
          8.3,
          8.5,
          8.7,
          8.9,
          9.1,
          9.3,
          9.5,
          9.7,
          9.8,
          10,
          10.2,
          10.4,
          10.6,
          10.8,
          11,
          11.2,
          11.4,
          11.6,
          11.7,
          11.9,
          12.1,
          12.3,
          12.5,
          12.7,
          12.9,
          13.1,
          13.2,
          13.4,
          13.6,
          13.8,
          14,
          14.2,
          14.4,
          14.5,
          14.7,
          14.9,
          15.1,
          15.3,
          15.5,
          15.6,
          15.8,
          16,
          16.2,
          16.4,
          16.5,
          16.7,
          16.9,
          17.1,
          17.3
        ],
        eCUMapRange: [1, 4],
        brakeBiasRange: [47.5, 67],
        brakeBiasStep: 0.3,
        steerRatioRange: [12, 17],
        wheelRatesFront: [122e3, 132e3, 142e3, 152e3, 162e3, 172e3, 182e3],
        wheelRatesRear: [94e3, 104e3, 114e3, 124e3, 134e3, 144e3, 154e3],
        bumpStopRateRange: [300, 2500],
        bumpStopRateStep: 100,
        bumpStopWindowFrontRange: [0, 37],
        bumpStopWindowRearRange: [0, 56],
        preloadRange: [20, 160],
        bumpSlowRange: [0, 40],
        reboundSlowRange: [0, 40],
        bumpFastRange: [0, 49],
        reboundFastRange: [0, 49],
        rideHeightFrontRange: [55, 70],
        rideHeightRearRange: [55, 80],
        rideHeightFrontRange_n24h: [70, 90],
        rideHeightRearRange_n24h: [70, 90],
        rearWingRange: [0, 4],
        splitterRange: [0, 0],
        antirollBarFrontRange: [1, 5],
        antirollBarRearRange: [1, 5]
      },
      porsche_991_gt3_r: {
        ...commonConfig,
        fullName: "Porsche 991 GT3 R",
        year: 2018,
        category: "gt3",
        tyrePressureRange: [20.3, 35],
        toeFrontRange: [-0.4, 0.4],
        toeRearRange: [-0.4, 0.4],
        camberFrontRange: [-4, -1.5],
        camberRearRange: [-3.5, -1],
        casterArr: [
          7.3,
          7.4,
          7.5,
          7.6,
          7.7,
          7.8,
          7.9,
          8,
          8.1,
          8.2,
          8.3,
          8.4,
          8.5,
          8.6,
          8.7,
          8.8,
          8.9,
          9,
          9.1,
          9.2,
          9.3,
          9.4,
          9.5,
          9.6,
          9.7,
          9.8,
          9.9,
          10,
          10.1,
          10.2,
          10.3
        ],
        eCUMapRange: [1, 10],
        brakeBiasRange: [43, 64],
        brakeBiasStep: 0.2,
        steerRatioRange: [11, 17],
        wheelRatesFront: [83e3, 1e5, 116e3, 133e3, 149e3, 166e3],
        wheelRatesRear: [115e3, 128e3, 141e3, 154e3, 167e3, 18e4],
        bumpStopRateRange: [300, 2500],
        bumpStopRateStep: 100,
        bumpStopWindowFrontRange: [0, 50],
        bumpStopWindowRearRange: [0, 50],
        preloadRange: [20, 300],
        bumpSlowRange: [0, 17],
        reboundSlowRange: [0, 17],
        bumpFastRange: [0, 12],
        reboundFastRange: [0, 12],
        rideHeightFrontRange: [60, 85],
        rideHeightRearRange: [60, 90],
        rideHeightFrontRange_n24h: [70, 90],
        rideHeightRearRange_n24h: [70, 90],
        rearWingRange: [0, 12],
        splitterRange: [0, 6],
        antirollBarFrontRange: [1, 5],
        antirollBarRearRange: [1, 5]
      },
      alpine_a110_gt4: {
        ...commonConfig,
        fullName: "Alpine A110 GT4",
        year: 2018,
        category: "gt4",
        tyrePressureRange: [17, 35],
        toeFrontRange: [-0.4, 0.4],
        toeRearRange: [-0.4, 0.4],
        camberFrontRange: [-5, 0],
        camberRearRange: [-5, 0],
        casterArr: [
          7.3,
          7.5,
          7.7,
          7.9,
          8.1,
          8.2,
          8.4,
          8.6,
          8.8,
          9,
          9.2,
          9.4,
          9.6,
          9.7,
          9.9,
          10.1,
          10.3,
          10.5,
          10.7,
          10.9,
          11.1,
          11.2,
          11.4,
          11.6,
          11.8,
          12,
          12.2,
          12.4,
          12.6,
          12.7,
          12.9,
          13.1,
          13.3,
          13.5,
          13.7
        ],
        eCUMapRange: [1, 1],
        brakeBiasRange: [45, 70],
        brakeBiasStep: 0.2,
        steerRatioRange: [12, 18],
        wheelRatesFront: [62500, 92500],
        wheelRatesRear: [73e3, 103300],
        bumpStopRateRange: [300, 1e3],
        bumpStopRateStep: 100,
        bumpStopWindowFrontRange: [0, 0],
        bumpStopWindowRearRange: [0, 0],
        preloadRange: [10, 80],
        bumpSlowRange: [0, 24],
        reboundSlowRange: [0, 24],
        bumpFastRange: [0, 0],
        reboundFastRange: [0, 0],
        rideHeightFrontRange: [95, 120],
        rideHeightRearRange: [85, 125],
        rideHeightFrontRange_n24h: [95, 120],
        rideHeightRearRange_n24h: [85, 125],
        rearWingRange: [0, 4],
        splitterRange: [0, 0],
        antirollBarFrontRange: [1, 4],
        antirollBarRearRange: [1, 4]
      },
      amr_v8_vantage_gt4: {
        ...commonConfig,
        fullName: "AMR V8 Vantage GT4",
        year: 2018,
        category: "gt4",
        tyrePressureRange: [17, 35],
        toeFrontRange: [-0.4, 0.4],
        toeRearRange: [-0.4, 0.4],
        camberFrontRange: [-4, 0],
        camberRearRange: [-4, 0],
        casterArr: [
          10.7,
          10.9,
          11.1,
          11.3,
          11.5,
          11.6,
          11.8,
          12,
          12.2,
          12.4,
          12.5,
          12.7,
          12.9,
          13.1,
          13.3,
          13.4,
          13.6,
          13.8,
          14,
          14.2,
          14.3,
          14.5,
          14.7,
          14.9,
          15,
          15.2,
          15.4,
          15.6,
          15.7,
          15.9,
          16.1
        ],
        eCUMapRange: [1, 1],
        brakeBiasRange: [45, 65],
        brakeBiasStep: 0.2,
        steerRatioRange: [14, 18],
        wheelRatesFront: [8e4, 11e4],
        wheelRatesRear: [7e4, 8e4],
        bumpStopRateRange: [300, 1e3],
        bumpStopRateStep: 100,
        bumpStopWindowFrontRange: [0, 0],
        bumpStopWindowRearRange: [0, 0],
        preloadRange: [10, 80],
        bumpSlowRange: [0, 24],
        reboundSlowRange: [0, 24],
        bumpFastRange: [0, 0],
        reboundFastRange: [0, 0],
        rideHeightFrontRange: [98, 120],
        rideHeightRearRange: [102, 130],
        rideHeightFrontRange_n24h: [98, 120],
        rideHeightRearRange_n24h: [102, 130],
        rearWingRange: [0, 4],
        splitterRange: [0, 5],
        antirollBarFrontRange: [1, 4],
        antirollBarRearRange: [1, 4]
      },
      audi_r8_lms_gt4: {
        ...commonConfig,
        fullName: "Audi R8 LMS GT4",
        year: 2018,
        category: "gt4",
        tyrePressureRange: [17, 35],
        toeFrontRange: [-0.4, 0.4],
        toeRearRange: [-0.4, 0.4],
        camberFrontRange: [-4.5, 0],
        camberRearRange: [-4.5, 0],
        casterArr: [
          6.6,
          6.8,
          7,
          7.2,
          7.4,
          7.6,
          7.8,
          8,
          8.2,
          8.4,
          8.6,
          8.8,
          8.9,
          9.1,
          9.3,
          9.5,
          9.7,
          9.9,
          10.1,
          10.3,
          10.5,
          10.7,
          10.9,
          11.1,
          11.3,
          11.5,
          11.7,
          11.9,
          12.1,
          12.3,
          12.5,
          12.7,
          12.9,
          13.1,
          13.3
        ],
        eCUMapRange: [1, 1],
        brakeBiasRange: [50, 70],
        brakeBiasStep: 0.2,
        steerRatioRange: [14, 18],
        wheelRatesFront: [142e3, 16e4],
        wheelRatesRear: [146e3, 163e3],
        bumpStopRateRange: [300, 1e3],
        bumpStopRateStep: 100,
        bumpStopWindowFrontRange: [0, 0],
        bumpStopWindowRearRange: [0, 0],
        preloadRange: [10, 80],
        bumpSlowRange: [1, 22],
        reboundSlowRange: [1, 22],
        bumpFastRange: [0, 0],
        reboundFastRange: [0, 0],
        rideHeightFrontRange: [105, 120],
        rideHeightRearRange: [112, 125],
        rideHeightFrontRange_n24h: [105, 130],
        rideHeightRearRange_n24h: [107, 125],
        rearWingRange: [0, 4],
        splitterRange: [0, 5],
        antirollBarFrontRange: [1, 4],
        antirollBarRearRange: [1, 4]
      },
      bmw_m4_gt4: {
        ...commonConfig,
        fullName: "BMW M4 GT4",
        year: 2018,
        category: "gt4",
        tyrePressureRange: [17, 35],
        toeFrontRange: [-0.2, 0.2],
        toeRearRange: [0, 0.31],
        camberFrontRange: [-4.5, -2.5],
        camberRearRange: [-3.5, -1.5],
        casterArr: [8.4],
        eCUMapRange: [1, 1],
        brakeBiasRange: [49, 58.9],
        brakeBiasStep: 0.3,
        steerRatioRange: [10, 16],
        wheelRatesFront: [165888, 202752],
        wheelRatesRear: [103335, 130891],
        bumpStopRateRange: [300, 1e3],
        bumpStopRateStep: 100,
        bumpStopWindowFrontRange: [0, 48],
        bumpStopWindowRearRange: [0, 40],
        preloadRange: [10, 80],
        bumpSlowRange: [0, 24],
        reboundSlowRange: [0, 24],
        bumpFastRange: [0, 0],
        reboundFastRange: [0, 0],
        rideHeightFrontRange: [80, 100],
        rideHeightRearRange: [75, 100],
        rideHeightFrontRange_n24h: [80, 100],
        rideHeightRearRange_n24h: [75, 100],
        rearWingRange: [0, 4],
        splitterRange: [0, 5],
        antirollBarFrontRange: [1, 4],
        antirollBarRearRange: [1, 4]
      },
      chevrolet_camaro_gt4r: {
        ...commonConfig,
        fullName: "Chevrolet Camaro GT4.R",
        year: 2018,
        category: "gt4",
        tyrePressureRange: [17, 35],
        toeFrontRange: [-0.2, 0.2],
        toeRearRange: [0, 0.31],
        camberFrontRange: [-5, -2.5],
        camberRearRange: [-3.5, -1.5],
        casterArr: [7.1, 7.1],
        eCUMapRange: [1, 1],
        brakeBiasRange: [47, 57],
        brakeBiasStep: 0.2,
        steerRatioRange: [10, 16],
        wheelRatesFront: [165888, 202752],
        wheelRatesRear: [9e4, 114e3],
        bumpStopRateRange: [300, 1e3],
        bumpStopRateStep: 100,
        bumpStopWindowFrontRange: [0, 0],
        bumpStopWindowRearRange: [0, 0],
        preloadRange: [10, 80],
        bumpSlowRange: [0, 24],
        reboundSlowRange: [0, 24],
        bumpFastRange: [0, 0],
        reboundFastRange: [0, 0],
        rideHeightFrontRange: [120, 130],
        rideHeightRearRange: [123, 130],
        rideHeightFrontRange_n24h: [115, 120],
        rideHeightRearRange_n24h: [123, 130],
        rearWingRange: [0, 4],
        splitterRange: [0, 5],
        antirollBarFrontRange: [1, 4],
        antirollBarRearRange: [1, 4]
      },
      ginetta_g55_gt4: {
        ...commonConfig,
        fullName: "Ginetta G55 GT4",
        year: 2018,
        category: "gt4",
        tyrePressureRange: [17, 35],
        toeFrontRange: [-0.4, 0.4],
        toeRearRange: [-0.4, 0.4],
        camberFrontRange: [-4, -0.5],
        camberRearRange: [-3.5, -0.5],
        casterArr: [
          3.7,
          4,
          4.2,
          4.5,
          4.8,
          5,
          5.3,
          5.5,
          5.8,
          6.1,
          6.3,
          6.6,
          6.9,
          7.1,
          7.4,
          7.6,
          7.9,
          8.2,
          8.4,
          8.7,
          9,
          9.2,
          9.5,
          9.7,
          10,
          10.3,
          10.5,
          10.8,
          11.1,
          11.3,
          11.6
        ],
        eCUMapRange: [1, 1],
        brakeBiasRange: [46, 67],
        brakeBiasStep: 0.2,
        steerRatioRange: [11, 17],
        wheelRatesFront: [8e4, 12e4],
        wheelRatesRear: [6e4, 1e5],
        bumpStopRateRange: [300, 1e3],
        bumpStopRateStep: 100,
        bumpStopWindowFrontRange: [0, 175],
        bumpStopWindowRearRange: [0, 172],
        preloadRange: [10, 80],
        bumpSlowRange: [0, 24],
        reboundSlowRange: [0, 24],
        bumpFastRange: [0, 0],
        reboundFastRange: [0, 0],
        rideHeightFrontRange: [80, 110],
        rideHeightRearRange: [76, 110],
        rideHeightFrontRange_n24h: [75, 110],
        rideHeightRearRange_n24h: [76, 110],
        rearWingRange: [0, 4],
        splitterRange: [0, 5],
        antirollBarFrontRange: [1, 4],
        antirollBarRearRange: [1, 4]
      },
      ktm_xbow_gt4: {
        ...commonConfig,
        fullName: "KTM X-Bow GT4",
        year: 2018,
        category: "gt4",
        tyrePressureRange: [17, 35],
        toeFrontRange: [-0.4, 0.4],
        toeRearRange: [-0.4, 0.4],
        camberFrontRange: [-2.2, -0.5],
        camberRearRange: [-2.2, -0.5],
        casterArr: [
          1.7,
          1.9,
          2.1,
          2.3,
          2.5,
          2.7,
          2.9,
          3,
          3.2,
          3.4,
          3.6,
          3.8,
          4,
          4.2,
          4.4,
          4.6,
          4.8,
          5,
          5.2,
          5.4,
          5.5,
          5.7,
          5.9,
          6.1,
          6.3,
          6.5,
          6.7,
          6.9,
          7.1,
          7.3,
          7.5
        ],
        eCUMapRange: [1, 1],
        brakeBiasRange: [44, 65],
        brakeBiasStep: 0.2,
        steerRatioRange: [11, 17],
        wheelRatesFront: [87e3, 127e3],
        wheelRatesRear: [81e3, 131e3],
        bumpStopRateRange: [300, 1e3],
        bumpStopRateStep: 100,
        bumpStopWindowFrontRange: [0, 52],
        bumpStopWindowRearRange: [0, 60],
        preloadRange: [10, 80],
        bumpSlowRange: [0, 24],
        reboundSlowRange: [0, 24],
        bumpFastRange: [0, 0],
        reboundFastRange: [0, 0],
        rideHeightFrontRange: [110, 130],
        rideHeightRearRange: [110, 130],
        rideHeightFrontRange_n24h: [110, 130],
        rideHeightRearRange_n24h: [110, 130],
        rearWingRange: [0, 4],
        splitterRange: [0, 5],
        antirollBarFrontRange: [1, 4],
        antirollBarRearRange: [1, 4]
      },
      maserati_mc_gt4: {
        ...commonConfig,
        fullName: "Maserati GranTurismo MC GT4",
        year: 2018,
        category: "gt4",
        tyrePressureRange: [17, 35],
        toeFrontRange: [-0.4, 0.4],
        toeRearRange: [-0.4, 0.4],
        camberFrontRange: [-4.3, -2.7],
        camberRearRange: [-3.8, -2.2],
        casterArr: [
          3.4,
          3.6,
          3.8,
          4.1,
          4.3,
          4.5,
          4.7,
          4.9,
          5.1,
          5.4,
          5.6,
          5.8,
          6,
          6.3,
          6.5,
          6.7,
          6.9,
          7.1,
          7.4,
          7.6,
          7.8,
          8,
          8.2,
          8.5,
          8.7,
          8.9,
          9.1,
          9.3,
          9.6,
          9.8,
          10
        ],
        eCUMapRange: [1, 1],
        brakeBiasRange: [49, 60],
        brakeBiasStep: 0.2,
        steerRatioRange: [14, 18],
        wheelRatesFront: [116e3, 186e3],
        wheelRatesRear: [113e3, 163e3],
        bumpStopRateRange: [300, 1e3],
        bumpStopRateStep: 100,
        bumpStopWindowFrontRange: [0, 0],
        bumpStopWindowRearRange: [0, 0],
        preloadRange: [20, 80],
        bumpSlowRange: [0, 24],
        reboundSlowRange: [0, 24],
        bumpFastRange: [0, 0],
        reboundFastRange: [0, 0],
        rideHeightFrontRange: [80, 110],
        rideHeightRearRange: [105, 130],
        rideHeightFrontRange_n24h: [80, 110],
        rideHeightRearRange_n24h: [105, 130],
        rearWingRange: [0, 4],
        splitterRange: [0, 5],
        antirollBarFrontRange: [1, 4],
        antirollBarRearRange: [1, 4]
      },
      mclaren_570s_gt4: {
        ...commonConfig,
        fullName: "McLaren 570S GT4",
        year: 2018,
        category: "gt4",
        tyrePressureRange: [17, 35],
        toeFrontRange: [-0.4, 0.4],
        toeRearRange: [-0.4, 0.4],
        camberFrontRange: [-5, 0],
        camberRearRange: [-5, 0],
        casterArr: [5.3, 5.5, 5.8, 6, 6.3, 6.5, 6.8, 7, 7.3, 7.5, 7.8, 8],
        eCUMapRange: [1, 1],
        brakeBiasRange: [60, 60],
        brakeBiasStep: 0.2,
        steerRatioRange: [11, 17],
        wheelRatesFront: [14e4, 175520],
        wheelRatesRear: [8e4, 162850],
        bumpStopRateRange: [300, 1e3],
        bumpStopRateStep: 100,
        bumpStopWindowFrontRange: [0, 36],
        bumpStopWindowRearRange: [0, 57],
        preloadRange: [0, 0],
        preloadStep: 0,
        bumpSlowRange: [0, 39],
        reboundSlowRange: [0, 59],
        bumpFastRange: [0, 0],
        reboundFastRange: [0, 0],
        rideHeightFrontRange: [90, 110],
        rideHeightRearRange: [95, 120],
        rideHeightFrontRange_n24h: [95, 110],
        rideHeightRearRange_n24h: [95, 120],
        rearWingRange: [1, 5],
        splitterRange: [0, 5],
        antirollBarFrontRange: [1, 4],
        antirollBarRearRange: [1, 4]
      },
      mercedes_amg_gt4: {
        ...commonConfig,
        fullName: "Mercedes-AMG GT4",
        year: 2018,
        category: "gt4",
        tyrePressureRange: [17, 35],
        toeFrontRange: [-0.2, 0.2],
        toeRearRange: [0, 0.31],
        camberFrontRange: [-4.5, -2.5],
        camberRearRange: [-3.5, -1.5],
        casterArr: [
          10.7,
          10.9,
          11.1,
          11.3,
          11.5,
          11.6,
          11.8,
          12,
          12.2,
          12.4,
          12.5,
          12.7,
          12.9,
          13.1,
          13.3,
          13.4,
          13.6,
          13.8,
          14,
          14.2,
          14.3,
          14.5,
          14.7,
          14.9,
          15,
          15.2,
          15.4,
          15.6,
          15.7,
          15.9,
          16.1
        ],
        eCUMapRange: [1, 1],
        brakeBiasRange: [51, 60.9],
        brakeBiasStep: 0.3,
        steerRatioRange: [10, 17],
        wheelRatesFront: [78e3, 104e3],
        wheelRatesRear: [66e3, 66e3],
        bumpStopRateRange: [300, 1e3],
        bumpStopRateStep: 100,
        bumpStopWindowFrontRange: [0, 0],
        bumpStopWindowRearRange: [0, 0],
        preloadRange: [10, 80],
        bumpSlowRange: [0, 24],
        reboundSlowRange: [0, 24],
        bumpFastRange: [0, 0],
        reboundFastRange: [0, 0],
        rideHeightFrontRange: [103, 130],
        rideHeightRearRange: [101, 130],
        rideHeightFrontRange_n24h: [103, 130],
        rideHeightRearRange_n24h: [101, 130],
        rearWingRange: [1, 8],
        splitterRange: [0, 0],
        antirollBarFrontRange: [1, 4],
        antirollBarRearRange: [1, 4]
      }
    };
    cars.aston_martin_v12_vantage_gt3 = cars.amr_v12_vantage_gt3;
    cars.porsche_718_cayman_gt4_cs = cars.porsche_718_cayman_gt4_mr;
    cars.aston_martin_vantage_gt4 = cars.amr_v8_vantage_gt4;
  }
});

// src/utils/accParser.ts
var ACC_TRACKS;
var init_accParser = __esm({
  "src/utils/accParser.ts"() {
    init_cars();
    ACC_TRACKS = {
      monza: "Monza",
      spa: "Spa-Francorchamps",
      mount_panorama: "Mount Panorama (Bathurst)",
      silverstone: "Silverstone",
      barcelona: "Barcelona-Catalunya",
      brands_hatch: "Brands Hatch",
      imola: "Imola",
      kyalami: "Kyalami",
      nurburgring: "N\xFCrburgring GP",
      nurburgring_24h: "Nordschleife",
      paul_ricard: "Paul Ricard",
      zandvoort: "Zandvoort",
      zolder: "Zolder",
      hungaroring: "Hungaroring",
      misano: "Misano",
      cota: "Circuit of the Americas",
      watkins_glen: "Watkins Glen",
      indianapolis: "Indianapolis",
      donington: "Donington Park",
      oulton_park: "Oulton Park",
      snetterton: "Snetterton",
      laguna_seca: "Laguna Seca",
      suzuka: "Suzuka",
      red_bull_ring: "Red Bull Ring",
      valencia: "Valencia (Ricardo Tormo)",
      jeddah: "Jeddah Corniche Circuit"
    };
  }
});

// src/services/sync/mapping.ts
function parseSeriesEvent(rawSeriesName) {
  const clean = (rawSeriesName || "").trim();
  const trailingRnd = clean.match(/^(.*?)\s*[-–]\s*Round\s*(\d+)\s*$/i);
  const leadingRnd = clean.match(/^Round\s*(\d+)\s*[-–]?\s*(.+)$/i);
  let roundNumber = null;
  let baseName = clean;
  if (trailingRnd) {
    baseName = trailingRnd[1].trim();
    roundNumber = parseInt(trailingRnd[2], 10);
  } else if (leadingRnd) {
    baseName = leadingRnd[2].trim();
    roundNumber = parseInt(leadingRnd[1], 10);
  } else {
    const anyRnd = clean.match(/Round\s*(\d+)/i);
    if (anyRnd) {
      roundNumber = parseInt(anyRnd[1], 10);
      baseName = clean.replace(/[-–]?\s*Round\s*\d+/i, "").trim();
    }
  }
  if (/^gt4\s+world\s+tour\b/i.test(baseName)) {
    baseName = "GT4 World Tour";
  }
  const isSpecialEvent = roundNumber === null;
  const seriesGroupName = isSpecialEvent ? "Special Events" : baseName || clean;
  const seriesGroupId = seriesGroupName.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  return {
    seriesGroupId: seriesGroupId || "lnr-acc",
    seriesGroupName,
    roundNumber,
    isSpecialEvent
  };
}
function sydneyToUtcIso(dateStr) {
  if (!dateStr) return "";
  const clean = dateStr.replace(/\u00a0/g, " ").trim();
  const m = clean.match(/^(\d{4})-(\d{2})-(\d{2})[\sT]+(\d{1,2}):(\d{2})/);
  if (!m) return "";
  const [_, y, mo, d, h, min] = m;
  const monthNum = parseInt(mo, 10);
  const isAedt = monthNum >= 10 || monthNum <= 3 || monthNum === 4 && parseInt(d, 10) < 7;
  const offset = isAedt ? "+11:00" : "+10:00";
  try {
    return (/* @__PURE__ */ new Date(`${y}-${mo.padStart(2, "0")}-${d.padStart(2, "0")}T${h.padStart(2, "0")}:${min.padStart(2, "0")}:00${offset}`)).toISOString();
  } catch {
    return "";
  }
}
function resolveCarFromSeries(seriesName) {
  const lower = (seriesName || "").toLowerCase();
  if (lower.includes("ginetta")) return { carKey: "ginetta_g55_gt4", carName: "Ginetta G55 GT4" };
  if (lower.includes("aston") && lower.includes("gt4")) return { carKey: "amr_v8_vantage_gt4", carName: "Aston Martin Vantage GT4" };
  if (lower.includes("alpine")) return { carKey: "alpine_a110_gt4", carName: "Alpine A110 GT4" };
  if (lower.includes("camaro") || lower.includes("chevrolet")) return { carKey: "chevrolet_camaro_gt4r", carName: "Chevrolet Camaro GT4.R" };
  if (lower.includes("gt4") && lower.includes("audi")) return { carKey: "audi_r8_lms_gt4", carName: "Audi R8 LMS GT4" };
  if (lower.includes("gt4") && lower.includes("bmw")) return { carKey: "bmw_m4_gt4", carName: "BMW M4 GT4" };
  if (lower.includes("gt4") && lower.includes("mercedes")) return { carKey: "mercedes_amg_gt4", carName: "Mercedes-AMG GT4" };
  if (lower.includes("gt4") && lower.includes("mclaren")) return { carKey: "mclaren_570s_gt4", carName: "McLaren 570S GT4" };
  if (lower.includes("gt4") && lower.includes("porsche")) return { carKey: "porsche_718_cayman_gt4_mr", carName: "Porsche 718 Cayman GT4" };
  if (lower.includes("mustang")) return { carKey: "ford_mustang_gt3", carName: "Ford Mustang GT3 (2024)" };
  if (lower.includes("bull") || lower.includes("lamborghini")) return { carKey: "lamborghini_huracan_gt3_evo2", carName: "Lamborghini Huracan GT3 Evo 2" };
  if (lower.includes("porsche") && lower.includes("cup")) return { carKey: "porsche_992_gt3_cup", carName: "Porsche 911 GT3 Cup (992)" };
  if (lower.includes("porsche")) return { carKey: "porsche_992_gt3_r", carName: "Porsche 911 GT3 R (992)" };
  if (lower.includes("m2")) return { carKey: "bmw_m2_cs_racing", carName: "BMW M2 CS Racing (TCX)" };
  if (lower.includes("bmw")) return { carKey: "bmw_m4_gt3", carName: "BMW M4 GT3" };
  if (lower.includes("aston")) return { carKey: "amr_v8_vantage_gt3", carName: "Aston Martin Vantage V8 GT3" };
  if (lower.includes("gt2")) return { carKey: "all_gt2", carName: "GT2 Class" };
  if (lower.includes("gt4")) return { carKey: "all_gt4", carName: "GT4 Class" };
  if (lower.includes("gt3") || lower.includes("triple crown")) return { carKey: "all_gt3", carName: "GT3 Class" };
  return { carKey: "all_gt3", carName: "GT3 Class" };
}
function canonicalizeDriverId(name) {
  if (!name) return "unknown-driver";
  return name.toLowerCase().trim().replace(/[^a-z0-9_-]/g, "-").replace(/-+/g, "-").replace(/^-|-$/g, "");
}
function resolveTrackKey(rawTrack) {
  if (!rawTrack) return "monza";
  const lower = rawTrack.toLowerCase().trim();
  if (ACC_TRACKS[lower]) return lower;
  if (lower.includes("bathurst") || lower.includes("panorama") || lower.includes("mount")) return "mount_panorama";
  if (lower.includes("nordschleife") || lower.includes("24h")) return "nurburgring_24h";
  if (lower.includes("nurburg") || lower.includes("n\xFCrburg") || lower.includes("ring gp")) return "nurburgring";
  if (lower.includes("spa") || lower.includes("francorchamps")) return "spa";
  if (lower.includes("monza")) return "monza";
  if (lower.includes("silverstone")) return "silverstone";
  if (lower.includes("kyalami")) return "kyalami";
  if (lower.includes("barcelona") || lower.includes("catalunya")) return "barcelona";
  if (lower.includes("brands") || lower.includes("hatch")) return "brands_hatch";
  if (lower.includes("imola")) return "imola";
  if (lower.includes("misano")) return "misano";
  if (lower.includes("paul") || lower.includes("ricard")) return "paul_ricard";
  if (lower.includes("zandvoort")) return "zandvoort";
  if (lower.includes("zolder")) return "zolder";
  if (lower.includes("hungaroring") || lower.includes("budapest")) return "hungaroring";
  if (lower.includes("donington")) return "donington";
  if (lower.includes("oulton")) return "oulton_park";
  if (lower.includes("snetterton")) return "snetterton";
  if (lower.includes("laguna") || lower.includes("seca")) return "laguna_seca";
  if (lower.includes("watkins") || lower.includes("glen")) return "watkins_glen";
  if (lower.includes("cota") || lower.includes("americas")) return "cota";
  if (lower.includes("indianapolis") || lower.includes("indy")) return "indianapolis";
  if (lower.includes("suzuka")) return "suzuka";
  if (lower.includes("red bull") || lower.includes("spielberg")) return "red_bull_ring";
  if (lower.includes("valencia")) return "valencia";
  return "monza";
}
var LNR_DEFAULT_SERIES_ID, LNR_DEFAULT_SHEET_ID, LNR_CALENDAR_GID, LNR_PACE_SHEET_ID;
var init_mapping = __esm({
  "src/services/sync/mapping.ts"() {
    init_accParser();
    LNR_DEFAULT_SERIES_ID = "lnr-acc-s18";
    LNR_DEFAULT_SHEET_ID = "1s9m3yWd-zBLKf4An5rAJ7sxHy9ouU4y8OZjnN9pXoEs";
    LNR_CALENDAR_GID = "2119190192";
    LNR_PACE_SHEET_ID = "1esx09kdOzaaplCMI4ouIYSBsayS54UlDKUq265_ADm4";
  }
});

// src/services/sync/seriesRoster.ts
function pointsForPosition(position) {
  if (!Number.isFinite(position) || position < 1) return 0;
  return LNR_POINTS_TABLE[position - 1] ?? 0;
}
function isObserverOrBotDriver(name) {
  const clean = (name || "").trim().toLowerCase();
  if (!clean) return true;
  return clean === "udp haymaker" || clean.startsWith("udp ");
}
function canonicalizeLnrDriverName(rawName) {
  const trimmed = (rawName || "").trim();
  if (!trimmed) return "";
  const lower = trimmed.toLowerCase();
  if (DRIVER_NAME_ALIASES[lower]) return DRIVER_NAME_ALIASES[lower];
  const strippedTag = lower.replace(/#\d+$/, "").trim();
  if (DRIVER_NAME_ALIASES[strippedTag]) return DRIVER_NAME_ALIASES[strippedTag];
  if (ROSTER_BY_KEY[lower]) return ROSTER_BY_KEY[lower].name;
  if (ROSTER_BY_KEY[strippedTag]) return ROSTER_BY_KEY[strippedTag].name;
  return trimmed;
}
function getDriverRating(driverName) {
  const canonical = canonicalizeLnrDriverName(driverName).toLowerCase();
  return ROSTER_BY_KEY[canonical]?.rating;
}
function resolveDriverSeriesClass(driverName, seriesGroupId, explicitClass) {
  if (explicitClass && explicitClass.trim()) {
    const low = explicitClass.toLowerCase().trim();
    if (low.includes("pro-am") || low.includes("proam") || low.includes("silver")) return "proam";
    if (low.includes("am") || low.includes("bronze")) return "am";
    if (low.includes("pro")) return "pro";
  }
  const canonical = canonicalizeLnrDriverName(driverName).toLowerCase();
  if (seriesGroupId && SERIES_CLASS_OVERRIDES[seriesGroupId]?.[canonical]) {
    return SERIES_CLASS_OVERRIDES[seriesGroupId][canonical];
  }
  const entry = ROSTER_BY_KEY[canonical];
  if (entry) return entry.driverClass;
  return "am";
}
var DRIVER_NAME_ALIASES, CURRENT_LNR_ROSTER, SERIES_CLASS_OVERRIDES, ROSTER_BY_KEY, LNR_POINTS_TABLE;
var init_seriesRoster = __esm({
  "src/services/sync/seriesRoster.ts"() {
    DRIVER_NAME_ALIASES = {
      adamhally85: "AdamHallly85",
      "emc shhteeve": "eMC Shhteve",
      "emc shhteve": "eMC Shhteve",
      "gherkin#5020": "Gherkin5020",
      snipingfragz: "SnPingFragz",
      snpingfragz: "SnPingFragz",
      "agro cat#6016": "AGRO CAT",
      "agro cat": "AGRO CAT",
      "cptmcmurder#2196": "CptMcMurder",
      cptmcmurder: "CptMcMurder",
      "fatfishy#6670": "FatFishy",
      fatfishy: "FatFishy",
      anarkie14: "Anarkie14",
      oldskoolbenny: "OldSkoolBenny",
      hfleury: "Hfleury",
      dw40sparrafart: "DW40sparraFart",
      "teddie bear": "Teddie Bear",
      "zuuqa zu": "Zuuqa Zu",
      "vmo hetaraka": "VMO Hetaraka",
      "subz envvy": "SuBz EnvvY",
      "ngx go cat": "NGX Go Cat"
    };
    CURRENT_LNR_ROSTER = [
      // ACC Pro Drivers
      { name: "KLA53N", driverClass: "pro", rating: 1643.8 },
      { name: "JTilley81", driverClass: "pro", rating: 1637.5 },
      { name: "Anarkie14", driverClass: "pro", rating: 1623.7 },
      { name: "Barney888", driverClass: "pro", rating: 1588.2 },
      { name: "Lit3mcq33n", driverClass: "pro", rating: 1575.4 },
      { name: "SilkierApollo81", driverClass: "pro", rating: 1571.3 },
      { name: "JaxDefected", driverClass: "pro", rating: 1570 },
      { name: "JrMrFibble", driverClass: "pro", rating: 1564.2 },
      { name: "Rhwinner", driverClass: "pro", rating: 1559.2 },
      { name: "DaddyBulgarian", driverClass: "pro", rating: 1548.1 },
      { name: "FatFishy", driverClass: "pro", rating: 1540.8 },
      { name: "DizzyStuff17", driverClass: "pro", rating: 1529.2 },
      // ACC Pro-AM Drivers
      { name: "CptMcMurder", driverClass: "proam", rating: 1535.8 },
      { name: "Haydo1804", driverClass: "proam", rating: 1521.6 },
      { name: "AdamHallly85", driverClass: "proam", rating: 1519.4 },
      { name: "OldSkoolBenny", driverClass: "proam", rating: 1513.9 },
      { name: "AGRO CAT", driverClass: "proam", rating: 1477.5 },
      { name: "Pickle351", driverClass: "proam", rating: 1477.3 },
      { name: "ZeusEugenius", driverClass: "proam", rating: 1475 },
      { name: "shanegtrx6", driverClass: "proam", rating: 1468.3 },
      { name: "VividBull888", driverClass: "proam", rating: 1466.1 },
      { name: "Hfleury", driverClass: "proam", rating: 1442.3 },
      // ACC AM Drivers
      { name: "Horgs_", driverClass: "am", rating: 1472 },
      { name: "Lochie211AUS", driverClass: "am", rating: 1464.3 },
      { name: "SnPingFragz", driverClass: "am", rating: 1453.5 },
      { name: "Aussy_Comando", driverClass: "am", rating: 1450.6 },
      { name: "NGX Go Cat", driverClass: "am", rating: 1429.5 },
      { name: "Vonzip93", driverClass: "am", rating: 1423.2 },
      { name: "TDUB", driverClass: "am", rating: 1401 },
      { name: "H0bzy", driverClass: "am", rating: 1388.8 },
      { name: "DW40sparraFart", driverClass: "am", rating: 1369.7 },
      { name: "Mumnohands00", driverClass: "am", rating: 1360.7 },
      { name: "Gherkin5020", driverClass: "am", rating: 1310.1 },
      { name: "VMO Hetaraka", driverClass: "am", rating: 1497.8 },
      { name: "Lumogin", driverClass: "am", rating: 1493.5 },
      { name: "SuBz EnvvY", driverClass: "am", rating: 1491.2 }
    ];
    SERIES_CLASS_OVERRIDES = {
      "raging-bulls-cup": {},
      "gt4-world-tour": {},
      "gt3-triple-crown": {},
      "ginetta-gt4-trophy": {}
    };
    ROSTER_BY_KEY = {};
    for (const entry of CURRENT_LNR_ROSTER) {
      ROSTER_BY_KEY[entry.name.toLowerCase()] = entry;
    }
    LNR_POINTS_TABLE = [25, 18, 15, 12, 10, 8, 6, 4, 2, 1];
  }
});

// src/services/sync/lnrPaceAndResults.ts
var lnrPaceAndResults_exports = {};
__export(lnrPaceAndResults_exports, {
  buildLeaguePaceAndResults: () => buildLeaguePaceAndResults,
  consistencyScoreFromMs: () => consistencyScoreFromMs,
  fetchLivePaceAndResults: () => fetchLivePaceAndResults,
  getTierFromPaceIndex: () => getTierFromPaceIndex,
  msToLapTime: () => msToLapTime,
  parseResultFileMeta: () => parseResultFileMeta
});
function getTierFromPaceIndex(paceIndex) {
  if (!Number.isFinite(paceIndex) || paceIndex <= 0) return "Developing";
  if (paceIndex >= 98.5) return "Alien";
  if (paceIndex >= 97) return "Competitive";
  if (paceIndex >= 95.5) return "Good";
  if (paceIndex >= 94) return "Midpack";
  return "Developing";
}
function consistencyScoreFromMs(consistencyMs) {
  if (!Number.isFinite(consistencyMs) || consistencyMs <= 0) return 0;
  const raw = 100 - consistencyMs / 80;
  return Math.round(Math.max(50, Math.min(99.9, raw)) * 10) / 10;
}
function msToLapTime(msRaw) {
  const ms = typeof msRaw === "number" ? msRaw : parseFloat(String(msRaw || ""));
  if (!Number.isFinite(ms) || ms <= 0 || ms > 36e5) return "-";
  const minutes = Math.floor(ms / 6e4);
  const seconds = Math.floor(ms % 6e4 / 1e3);
  const millis = Math.round(ms % 1e3);
  return `${minutes}:${String(seconds).padStart(2, "0")}.${String(millis).padStart(3, "0")}`;
}
function parseResultFileMeta(resultFile) {
  const clean = (resultFile || "").trim();
  const m = clean.match(/^(\d{2})(\d{2})(\d{2})_(\d{6})_([A-Z]+)\.json$/i);
  if (!m) return null;
  const [, yy, mm, dd, hhmmss, ses] = m;
  const upperSes = ses.toUpperCase();
  const sessionType = upperSes === "R" ? "R" : upperSes === "Q" ? "Q" : upperSes === "FP" ? "FP" : "OTHER";
  return {
    dateStr: `20${yy}-${mm}-${dd}`,
    hhmmss: parseInt(hhmmss, 10),
    sessionType
  };
}
function toSydneyDateString(isoStr) {
  if (!isoStr) return "";
  try {
    const d = new Date(isoStr);
    if (isNaN(d.getTime())) return "";
    return new Intl.DateTimeFormat("en-CA", {
      timeZone: "Australia/Sydney",
      year: "numeric",
      month: "2-digit",
      day: "2-digit"
    }).format(d);
  } catch {
    return "";
  }
}
function groupSessionResultFiles(sessionResultRows) {
  const byFile = /* @__PURE__ */ new Map();
  for (const row of sessionResultRows) {
    const resultFile = (row.ResultFile || row.resultFile || "").trim();
    if (!resultFile) continue;
    const meta = parseResultFileMeta(resultFile);
    if (!meta || meta.sessionType !== "R" && meta.sessionType !== "Q") continue;
    const rawTrack = (row.Track || row.track || "").trim();
    const trackKey = resolveTrackKey(rawTrack);
    const driverName = (row.LeagueDriver || row.Driver || "").trim();
    if (isObserverOrBotDriver(driverName)) continue;
    let group = byFile.get(resultFile);
    if (!group) {
      group = {
        resultFile,
        dateStr: meta.dateStr,
        hhmmss: meta.hhmmss,
        sessionType: meta.sessionType,
        trackKey,
        rows: []
      };
      byFile.set(resultFile, group);
    }
    group.rows.push(row);
  }
  return Array.from(byFile.values()).filter((g) => g.rows.length > 0);
}
function pickBestRaceFile(groups, sydneyDate, trackKey) {
  const exact = groups.filter(
    (g) => g.sessionType === "R" && g.dateStr === sydneyDate && g.trackKey === trackKey
  );
  if (exact.length === 0) return null;
  const sorted = [...exact].sort((a, b) => {
    const aEvening = a.hhmmss >= 19e4 ? 1 : 0;
    const bEvening = b.hhmmss >= 19e4 ? 1 : 0;
    if (aEvening !== bEvening) return bEvening - aEvening;
    if (b.rows.length !== a.rows.length) return b.rows.length - a.rows.length;
    return b.hhmmss - a.hhmmss;
  });
  return sorted[0];
}
function pickMatchingQualiFile(groups, raceFile) {
  const candidates = groups.filter(
    (g) => g.sessionType === "Q" && g.dateStr === raceFile.dateStr && g.trackKey === raceFile.trackKey && g.hhmmss <= raceFile.hhmmss
  );
  if (candidates.length === 0) return null;
  candidates.sort((a, b) => b.hhmmss - a.hhmmss);
  return candidates[0];
}
function buildLeaguePaceAndResults(params) {
  const { rounds, sessionResultRows, paceMetricsRows, trackCarRows } = params;
  const sessionGroups = groupSessionResultFiles(sessionResultRows);
  const resultsByRound = {};
  const standingsBySeries = {};
  for (const round of rounds) {
    if (round.isSpecialEvent) continue;
    if (!standingsBySeries[round.seriesGroupId]) {
      standingsBySeries[round.seriesGroupId] = {
        seriesGroupId: round.seriesGroupId,
        seriesGroupName: round.seriesGroupName,
        roundsCount: 0,
        completedRoundsCount: 0,
        latestRoundNumber: null,
        classes: { pro: [], proam: [], am: [] }
      };
    }
    standingsBySeries[round.seriesGroupId].roundsCount += 1;
    if (round.status === "completed") {
      standingsBySeries[round.seriesGroupId].completedRoundsCount += 1;
    }
  }
  const seriesStandingAccum = {};
  const driverGlobalRaceStats = {};
  let latestMatchedRecentResult = null;
  for (const round of rounds) {
    const sydneyDate = toSydneyDateString(round.startAt);
    const raceGroup = sydneyDate ? pickBestRaceFile(sessionGroups, sydneyDate, round.trackKey) : null;
    if (!raceGroup) continue;
    const qualiGroup = pickMatchingQualiFile(sessionGroups, raceGroup);
    const qualiGridByDriver = /* @__PURE__ */ new Map();
    let poleDriverName = "";
    if (qualiGroup) {
      const sortedQ = [...qualiGroup.rows].sort(
        (a, b) => (parseInt(a.Position || "999", 10) || 999) - (parseInt(b.Position || "999", 10) || 999)
      );
      sortedQ.forEach((qr, qIdx) => {
        const dName = canonicalizeLnrDriverName(qr.LeagueDriver || qr.Driver || "");
        if (!dName || isObserverOrBotDriver(dName)) return;
        const qPos = parseInt(qr.Position || "", 10) || qIdx + 1;
        qualiGridByDriver.set(dName.toLowerCase(), qPos);
        if (qIdx === 0 || qPos === 1) poleDriverName = dName;
      });
    }
    const sortedRaceRows = [...raceGroup.rows].sort(
      (a, b) => (parseInt(a.Position || "999", 10) || 999) - (parseInt(b.Position || "999", 10) || 999)
    );
    const leaderLaps = parseInt(sortedRaceRows[0]?.LapCount || "0", 10) || 0;
    let fastestLapMs = Infinity;
    let fastestLapDriver = "";
    let fastestLapCar = "";
    for (const row of sortedRaceRows) {
      const bl = parseInt(row.BestLapMs || "0", 10) || 0;
      if (bl > 1e4 && bl < fastestLapMs) {
        fastestLapMs = bl;
        fastestLapDriver = canonicalizeLnrDriverName(row.LeagueDriver || row.Driver || "");
        fastestLapCar = (row.CarModel || "").trim() || round.carName;
      }
    }
    const classBuckets = {
      pro: [],
      proam: [],
      am: []
    };
    const allOverallEntries = [];
    sortedRaceRows.forEach((row, idx) => {
      const name = canonicalizeLnrDriverName(row.LeagueDriver || row.Driver || "");
      if (!name || isObserverOrBotDriver(name)) return;
      const driverId = canonicalizeDriverId(name);
      const driverClass = resolveDriverSeriesClass(name, round.seriesGroupId);
      const overallPos = parseInt(row.Position || "", 10) || idx + 1;
      const laps = parseInt(row.LapCount || "0", 10) || 0;
      const car = (row.CarModel || "").trim() || round.carName;
      const blMs = parseInt(row.BestLapMs || "0", 10) || 0;
      const bestLap = msToLapTime(blMs);
      const gapMs = parseInt(row.GapMs || "0", 10) || 0;
      let gap = "-";
      if (idx === 0) {
        gap = "Winner";
      } else if (leaderLaps > 0 && laps < leaderLaps) {
        const diff = leaderLaps - laps;
        gap = `+${diff} ${diff === 1 ? "lap" : "laps"}`;
      } else if (gapMs > 0 && gapMs < 1e8) {
        gap = `+${(gapMs / 1e3).toFixed(3)}s`;
      } else if (laps > 0 && leaderLaps > 0 && laps === leaderLaps) {
        gap = "Lead lap";
      }
      const entry = {
        position: 0,
        // filled per-class below
        overallPosition: overallPos,
        driverId,
        name,
        class: driverClass,
        car,
        gap,
        laps,
        bestLap,
        bestLapMs: blMs,
        points: 0,
        qualifyingPos: qualiGridByDriver.get(name.toLowerCase()),
        status: laps > 0 ? "FINISHED" : "DNF"
      };
      classBuckets[driverClass].push(entry);
      allOverallEntries.push(entry);
    });
    ["pro", "proam", "am"].forEach((cls) => {
      classBuckets[cls].forEach((entry, clsIdx) => {
        entry.position = clsIdx + 1;
        entry.points = !round.isSpecialEvent && entry.laps > 0 ? pointsForPosition(entry.position) : 0;
        if (!driverGlobalRaceStats[entry.driverId]) {
          driverGlobalRaceStats[entry.driverId] = {
            name: entry.name,
            car: entry.car,
            races: 0,
            wins: 0,
            podiums: 0,
            poles: 0,
            fastestLaps: 0,
            qualiSum: 0,
            qualiCount: 0,
            finishSum: 0,
            points: 0,
            history: []
          };
        }
        const g = driverGlobalRaceStats[entry.driverId];
        g.car = entry.car || g.car;
        g.races += 1;
        if (entry.position === 1) g.wins += 1;
        if (entry.position <= 3) g.podiums += 1;
        if (poleDriverName && entry.name.toLowerCase() === poleDriverName.toLowerCase()) g.poles += 1;
        if (fastestLapDriver && entry.name.toLowerCase() === fastestLapDriver.toLowerCase()) g.fastestLaps += 1;
        if (entry.qualifyingPos) {
          g.qualiSum += entry.qualifyingPos;
          g.qualiCount += 1;
        }
        g.finishSum += entry.overallPosition;
        g.points += entry.points;
        g.history.push({
          roundNumber: round.roundNumber,
          roundId: round.id,
          trackName: round.trackName,
          car: entry.car,
          qualifyingPos: entry.qualifyingPos || entry.overallPosition,
          finishPos: entry.overallPosition,
          points: entry.points,
          penalties: 0,
          status: entry.status
        });
        if (!round.isSpecialEvent) {
          if (!seriesStandingAccum[round.seriesGroupId]) {
            seriesStandingAccum[round.seriesGroupId] = {};
          }
          const sMap = seriesStandingAccum[round.seriesGroupId];
          if (!sMap[entry.driverId]) {
            sMap[entry.driverId] = {
              position: 0,
              driverId: entry.driverId,
              name: entry.name,
              class: cls,
              car: entry.car,
              points: 0,
              wins: 0,
              podiums: 0,
              poles: 0,
              fastestLaps: 0,
              races: 0,
              roundScores: {}
            };
          }
          const st = sMap[entry.driverId];
          st.car = entry.car || st.car;
          st.points += entry.points;
          st.races += 1;
          if (entry.position === 1) st.wins += 1;
          if (entry.position <= 3) st.podiums += 1;
          if (poleDriverName && entry.name.toLowerCase() === poleDriverName.toLowerCase()) st.poles += 1;
          if (fastestLapDriver && entry.name.toLowerCase() === fastestLapDriver.toLowerCase()) st.fastestLaps += 1;
          st.roundScores[round.roundNumber] = (st.roundScores[round.roundNumber] || 0) + entry.points;
        }
      });
    });
    if (!round.isSpecialEvent && standingsBySeries[round.seriesGroupId]) {
      const currentLatest = standingsBySeries[round.seriesGroupId].latestRoundNumber || 0;
      if (round.roundNumber > currentLatest) {
        standingsBySeries[round.seriesGroupId].latestRoundNumber = round.roundNumber;
      }
    }
    const fastestLapObj = fastestLapMs < Infinity && fastestLapDriver ? {
      driver: fastestLapDriver,
      lapTime: msToLapTime(fastestLapMs),
      car: fastestLapCar
    } : void 0;
    resultsByRound[round.id] = {
      roundId: round.id,
      roundNumber: round.roundNumber,
      seriesGroupId: round.seriesGroupId,
      seriesGroupName: round.seriesGroupName,
      seriesName: round.seriesName,
      trackName: round.trackName,
      trackKey: round.trackKey,
      resultFile: raceGroup.resultFile,
      status: round.status,
      resultsByClass: classBuckets,
      fastestLap: fastestLapObj
    };
    if (round.status === "completed") {
      latestMatchedRecentResult = {
        roundNumber: round.roundNumber,
        isSpecialEvent: round.isSpecialEvent,
        roundId: round.id,
        seriesName: round.seriesName,
        trackName: round.trackName,
        format: round.format,
        podium: allOverallEntries.slice(0, 3).map((e) => ({
          pos: e.overallPosition,
          name: e.name,
          car: e.car,
          gap: e.gap
        })),
        ...fastestLapObj ? { fastestLap: { name: fastestLapObj.driver, lapTime: fastestLapObj.lapTime } } : {}
      };
    }
  }
  for (const [seriesGroupId, sMap] of Object.entries(seriesStandingAccum)) {
    const bundle = standingsBySeries[seriesGroupId];
    if (!bundle) continue;
    ["pro", "proam", "am"].forEach((cls) => {
      const rows = Object.values(sMap).filter((d) => d.class === cls).sort((a, b) => {
        if (b.points !== a.points) return b.points - a.points;
        if (b.wins !== a.wins) return b.wins - a.wins;
        return b.podiums - a.podiums;
      }).map((d, idx) => ({ ...d, position: idx + 1 }));
      bundle.classes[cls] = rows;
    });
  }
  const orderedRoundsDesc = [...rounds].filter((r) => !r.isSpecialEvent).reverse();
  const latestWithStandings = orderedRoundsDesc.find((r) => {
    const st = standingsBySeries[r.seriesGroupId];
    return st && (st.classes.pro.length > 0 || st.classes.proam.length > 0 || st.classes.am.length > 0);
  });
  const defaultStandingsSeriesId = latestWithStandings?.seriesGroupId || Object.keys(standingsBySeries).slice(-1)[0] || "raging-bulls-cup";
  const trackCarByDriver = /* @__PURE__ */ new Map();
  for (const row of trackCarRows) {
    const rawName = (row.Driver || row.driver || "").trim();
    if (!rawName || isObserverOrBotDriver(rawName)) continue;
    const name = canonicalizeLnrDriverName(rawName);
    const driverId = canonicalizeDriverId(name);
    const sessionType = (row.SessionType || "").trim().toUpperCase();
    if (sessionType && sessionType !== "R" && sessionType !== "Q") continue;
    const rawTrack = (row.Track || "").trim();
    const trackKey = resolveTrackKey(rawTrack);
    const pacePct = parseFloat(row.MedianSessionPacePercent || "0") || 0;
    const bestLapMs = parseFloat(row.BestLapMs || "0") || 0;
    const races = parseInt(row.SessionCount || "1", 10) || 1;
    const car = (row.CarModel || "").trim() || "GT3 / GT4";
    if (!trackCarByDriver.has(driverId)) {
      trackCarByDriver.set(driverId, []);
    }
    const existingList = trackCarByDriver.get(driverId);
    const keyMatch = existingList.find((x) => x.trackKey === trackKey && x.car === car);
    if (!keyMatch) {
      existingList.push({
        track: ACC_TRACKS[trackKey] || rawTrack.replace(/_/g, " ") || trackKey,
        trackKey,
        car,
        races,
        wins: 0,
        podiums: 0,
        bestLap: msToLapTime(bestLapMs),
        pacePercentage: Math.round(pacePct * 10) / 10,
        tier: getTierFromPaceIndex(pacePct)
      });
    } else if (sessionType === "R" && pacePct > 0) {
      keyMatch.races += races;
      if (pacePct > keyMatch.pacePercentage) {
        keyMatch.pacePercentage = Math.round(pacePct * 10) / 10;
        keyMatch.tier = getTierFromPaceIndex(pacePct);
      }
      if (bestLapMs > 0) keyMatch.bestLap = msToLapTime(bestLapMs);
    }
  }
  const driverMap = /* @__PURE__ */ new Map();
  for (const row of paceMetricsRows) {
    const rawName = (row.Driver || row.driver || "").trim();
    if (!rawName || isObserverOrBotDriver(rawName)) continue;
    const name = canonicalizeLnrDriverName(rawName);
    const driverId = canonicalizeDriverId(name);
    const paceIndex = parseFloat(row.PaceIndex || row.pacePercentage || "0") || 0;
    const paceRank = parseInt(row.PaceRank || "0", 10) || void 0;
    const paceConfidence = (row.PaceConfidence || "Low").trim();
    const paceForm = row.PaceForm !== "" ? parseFloat(row.PaceForm) : void 0;
    const consistencyMs = parseFloat(row.ConsistencyMs || "0") || 0;
    const cleanLapRaw = parseFloat(String(row.CleanLapRate || "0").replace("%", "")) || 0;
    const cleanLapRate = cleanLapRaw <= 1 ? Math.round(cleanLapRaw * 1e3) / 10 : cleanLapRaw;
    const raceEventsCount = parseInt(row.RaceEventsCount || "0", 10) || 0;
    const driverClass = resolveDriverSeriesClass(name, defaultStandingsSeriesId);
    const rating = getDriverRating(name);
    const gStats = driverGlobalRaceStats[driverId];
    const tcStats = (trackCarByDriver.get(driverId) || []).sort((a, b) => b.pacePercentage - a.pacePercentage).slice(0, 12);
    const recentHistory = (gStats?.history || []).slice().reverse();
    const recentForm = recentHistory.slice(0, 8).map((h) => ({
      roundNumber: h.roundNumber,
      roundId: h.roundId,
      trackName: h.trackName,
      finishPos: h.finishPos,
      points: h.points
    }));
    const trackPace = tcStats.filter((t) => t.pacePercentage > 0).slice(0, 8).map((t) => ({
      track: t.track,
      trackKey: t.trackKey,
      bestLap: t.bestLap,
      pacePercentage: t.pacePercentage,
      tier: t.tier
    }));
    const defaultBundle = standingsBySeries[defaultStandingsSeriesId];
    const seriesRow = defaultBundle?.classes[driverClass].find((r) => r.driverId === driverId) || null;
    const totalRaces = gStats?.races || raceEventsCount;
    driverMap.set(driverId, {
      id: driverId,
      name,
      class: driverClass,
      car: seriesRow?.car || gStats?.car || tcStats[0]?.car || "ACC Series",
      rating,
      paceConfidence,
      paceForm: Number.isFinite(paceForm) ? paceForm : void 0,
      cleanLapRate,
      consistencyMs: Math.round(consistencyMs),
      paceRank,
      seasonRecord: {
        races: totalRaces,
        wins: seriesRow?.wins ?? gStats?.wins ?? 0,
        podiums: seriesRow?.podiums ?? gStats?.podiums ?? 0,
        poles: seriesRow?.poles ?? gStats?.poles ?? 0,
        fastestLaps: seriesRow?.fastestLaps ?? gStats?.fastestLaps ?? 0,
        avgQuali: gStats && gStats.qualiCount > 0 ? Math.round(gStats.qualiSum / gStats.qualiCount * 10) / 10 : 0,
        avgFinish: gStats && gStats.races > 0 ? Math.round(gStats.finishSum / gStats.races * 10) / 10 : 0,
        points: seriesRow?.points ?? gStats?.points ?? 0,
        championshipPos: seriesRow?.position ?? paceRank ?? 0
      },
      overallPace: {
        percentage: Math.round(paceIndex * 100) / 100,
        tier: getTierFromPaceIndex(paceIndex),
        consistency: consistencyScoreFromMs(consistencyMs) || cleanLapRate,
        avgDeltaToPB: consistencyMs > 0 ? `\xB1${Math.round(consistencyMs)}ms MAD` : "-"
      },
      trackPace,
      trackCarStats: tcStats,
      recentForm,
      history: recentHistory.slice(0, 12)
    });
  }
  const drivers = Array.from(driverMap.values()).sort(
    (a, b) => b.overallPace.percentage - a.overallPace.percentage
  );
  const leaderboard = drivers.map((d, idx) => ({
    rank: d.paceRank || idx + 1,
    driverId: d.id,
    name: d.name,
    class: d.class,
    car: d.car,
    rating: d.rating,
    pacePercentage: d.overallPace.percentage,
    tier: d.overallPace.tier,
    paceConfidence: d.paceConfidence || "Low",
    paceForm: d.paceForm,
    consistency: d.overallPace.consistency,
    races: d.seasonRecord.races,
    points: d.seasonRecord.points
  }));
  const availableSeries = Object.values(standingsBySeries).filter((s) => s.roundsCount > 0).reverse().map((s) => ({
    id: s.seriesGroupId,
    name: s.seriesGroupName,
    roundsCount: s.roundsCount,
    completedRoundsCount: s.completedRoundsCount
  }));
  return {
    defaultStandingsSeriesId,
    availableSeries,
    standingsBySeries,
    resultsByRound,
    recentResults: latestMatchedRecentResult,
    drivers,
    leaderboard,
    updatedAt: (/* @__PURE__ */ new Date()).toISOString()
  };
}
async function fetchCsvTab(sheetId, tabName) {
  try {
    const url = `https://docs.google.com/spreadsheets/d/${sheetId}/gviz/tq?tqx=out:csv&sheet=${encodeURIComponent(tabName)}`;
    const res = await fetch(url);
    if (!res.ok) return [];
    const text = await res.text();
    return parseCsv(text);
  } catch (err) {
    console.warn(`[LNR Pace] Failed to fetch tab ${tabName}:`, err?.message || err);
    return [];
  }
}
async function fetchLivePaceAndResults(rounds, paceSheetId = LNR_PACE_SHEET_ID) {
  const now = Date.now();
  if (cachedPacePromise && now - cachedPaceAt < PACE_CACHE_TTL_MS) {
    return cachedPacePromise;
  }
  cachedPaceAt = now;
  cachedPacePromise = (async () => {
    const [paceMetricsRows, trackCarRows, sessionResultRows] = await Promise.all([
      fetchCsvTab(paceSheetId, "PaceMetrics"),
      fetchCsvTab(paceSheetId, "Driver_TrackCarStats"),
      fetchCsvTab(paceSheetId, "Session_Results")
    ]);
    return buildLeaguePaceAndResults({
      rounds,
      sessionResultRows,
      paceMetricsRows,
      trackCarRows
    });
  })();
  return cachedPacePromise;
}
var cachedPacePromise, cachedPaceAt, PACE_CACHE_TTL_MS;
var init_lnrPaceAndResults = __esm({
  "src/services/sync/lnrPaceAndResults.ts"() {
    init_accParser();
    init_lnrCalendar();
    init_mapping();
    init_seriesRoster();
    cachedPacePromise = null;
    cachedPaceAt = 0;
    PACE_CACHE_TTL_MS = 120 * 1e3;
  }
});

// src/services/sync/lnrCalendar.ts
var lnrCalendar_exports = {};
__export(lnrCalendar_exports, {
  LNR_RAW_ACC_EVENTS: () => LNR_RAW_ACC_EVENTS,
  buildLnrHomeSnapshot: () => buildLnrHomeSnapshot,
  buildLnrRounds: () => buildLnrRounds,
  fetchLiveLnrFeed: () => fetchLiveLnrFeed,
  fetchLnrCalendarRows: () => fetchLnrCalendarRows,
  getDefaultLnrRounds: () => getDefaultLnrRounds,
  parseCsv: () => parseCsv,
  splitCsvLine: () => splitCsvLine
});
module.exports = __toCommonJS(lnrCalendar_exports);
function splitCsvLine(line) {
  const values = [];
  let current = "";
  let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const char = line[i];
    if (char === '"') {
      if (inQuotes && line[i + 1] === '"') {
        current += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (char === "," && !inQuotes) {
      values.push(current);
      current = "";
    } else {
      current += char;
    }
  }
  values.push(current);
  return values;
}
function parseCsv(csvText) {
  const lines = csvText.split(/\r?\n/).filter((l) => l.trim().length > 0);
  if (lines.length < 2) return [];
  const headers = splitCsvLine(lines[0]).map((h) => h.trim());
  const rows = [];
  for (let i = 1; i < lines.length; i++) {
    const values = splitCsvLine(lines[i]);
    if (values.length === 0) continue;
    const row = {};
    headers.forEach((header, idx) => {
      row[header] = (values[idx] || "").trim();
    });
    rows.push(row);
  }
  return rows;
}
async function fetchLnrCalendarRows(sheetId = LNR_DEFAULT_SHEET_ID, gid = LNR_CALENDAR_GID) {
  try {
    const query = encodeURIComponent(
      "SELECT A, B, C, D, E, F, G, H WHERE B = 'ACC' AND C IS NOT NULL ORDER BY A ASC"
    );
    const url = `https://docs.google.com/spreadsheets/d/${sheetId}/gviz/tq?tqx=out:json&gid=${gid}&tq=${query}`;
    const res = await fetch(url);
    if (res.ok) {
      const text = await res.text();
      const match = text.match(/google\.visualization\.Query\.setResponse\(([\s\S]*)\);?/);
      if (match) {
        const data = JSON.parse(match[1]);
        const rows = data.table?.rows || [];
        const results = [];
        for (const row of rows) {
          const rawDate = String(row.c?.[0]?.f || row.c?.[0]?.v || "").replace(/\u00a0/g, " ").trim();
          const game = String(row.c?.[1]?.v || "").trim();
          if (game.toUpperCase() !== "ACC") continue;
          const series = String(row.c?.[2]?.v || "").trim();
          const location = String(row.c?.[3]?.v || "").trim();
          if (!location || series.toLowerCase().includes("break week")) continue;
          results.push({
            rawDate,
            game,
            series,
            location,
            dow: String(row.c?.[4]?.v || "").trim(),
            notes: String(row.c?.[5]?.v || "").trim(),
            discordChannel: String(row.c?.[6]?.v || "").trim(),
            format: String(row.c?.[7]?.v || "").trim()
          });
        }
        if (results.length > 0) {
          return results;
        }
      }
    }
  } catch (err) {
    console.warn("[LNR Calendar] GViz fetch failed, trying CSV export:", err?.message || err);
  }
  try {
    const url = `https://docs.google.com/spreadsheets/d/${sheetId}/export?format=csv&gid=${gid}`;
    const res = await fetch(url);
    if (res.ok) {
      const text = await res.text();
      const rows = parseCsv(text);
      const filtered = [];
      for (const r of rows) {
        const game = (r.Game || r.game || "").trim();
        const location = (r.Location || r.location || "").trim();
        const series = (r.Series || r.series || "").trim();
        if (game.toUpperCase() !== "ACC" || !location || series.toLowerCase().includes("break week")) {
          continue;
        }
        filtered.push({
          rawDate: (r["Event Date-TIme (Syd)"] || r["Event Date-TIme (Syd) "] || "").replace(/\u00a0/g, " ").trim(),
          game,
          series,
          location,
          dow: (r.DOW || r.dow || "").trim(),
          notes: (r.Notes || r.notes || "").trim(),
          discordChannel: (r["discord channel ID"] || "").trim(),
          format: (r["Race Format"] || r.format || "").trim()
        });
      }
      if (filtered.length > 0) return filtered;
    }
  } catch (err) {
    console.warn("[LNR Calendar] CSV export failed:", err?.message || err);
  }
  return [];
}
function buildLnrRounds(rows, nowMs = Date.now()) {
  const valid = rows.filter(
    (r) => (r.game || "").trim().toUpperCase() === "ACC" && Boolean((r.location || "").trim()) && !String(r.series || "").toLowerCase().includes("break week")
  );
  const sorted = [...valid].sort((a, b) => {
    const aMs = new Date(sydneyToUtcIso(a.rawDate) || 0).getTime();
    const bMs = new Date(sydneyToUtcIso(b.rawDate) || 0).getTime();
    return aMs - bMs;
  });
  return sorted.map((row, idx) => {
    const startAtUtc = sydneyToUtcIso(row.rawDate);
    const raceTimeMs = startAtUtc ? new Date(startAtUtc).getTime() : 0;
    const practiceAt = raceTimeMs ? new Date(raceTimeMs - 60 * 60 * 1e3).toISOString() : "";
    const qualifyingAt = raceTimeMs ? new Date(raceTimeMs - 15 * 60 * 1e3).toISOString() : "";
    let status = "upcoming";
    if (raceTimeMs && nowMs > raceTimeMs + 2 * 3600 * 1e3) {
      status = "completed";
    } else if (raceTimeMs && nowMs >= raceTimeMs && nowMs <= raceTimeMs + 2 * 3600 * 1e3) {
      status = "live";
    }
    const trackKey = resolveTrackKey(row.location);
    const { carKey, carName } = resolveCarFromSeries(row.series);
    const parsedSeries = parseSeriesEvent(row.series);
    const roundNumber = parsedSeries.roundNumber ?? idx + 1;
    const isSpecialEvent = parsedSeries.isSpecialEvent;
    const roundId = `r${String(idx + 1).padStart(2, "0")}`;
    return {
      id: roundId,
      roundNumber,
      isSpecialEvent,
      seriesGroupId: parsedSeries.seriesGroupId,
      seriesGroupName: parsedSeries.seriesGroupName,
      seriesName: row.series || "LNR ACC Event",
      trackKey,
      trackName: row.location || ACC_TRACKS[trackKey] || trackKey,
      carKey,
      carName,
      format: row.format || "Endurance",
      dow: row.dow || void 0,
      startAt: startAtUtc || new Date(nowMs).toISOString(),
      sessions: {
        practiceAt,
        qualifyingAt,
        raceAt: startAtUtc
      },
      status,
      notes: row.notes || void 0
    };
  });
}
function getDefaultLnrRounds(nowMs = Date.now()) {
  return buildLnrRounds(LNR_RAW_ACC_EVENTS, nowMs);
}
async function fetchLiveLnrFeed(seriesId = LNR_DEFAULT_SERIES_ID, sheetId = LNR_DEFAULT_SHEET_ID) {
  const now = Date.now();
  if (cachedFeedPromise && now - cachedFeedTimestamp < FEED_CACHE_TTL_MS) {
    return cachedFeedPromise;
  }
  cachedFeedTimestamp = now;
  cachedFeedPromise = (async () => {
    try {
      const apiRes = await fetch(`/api/lnr-calendar?seriesId=${encodeURIComponent(seriesId)}&sheetId=${encodeURIComponent(sheetId)}`);
      if (apiRes.ok) {
        const contentType = apiRes.headers.get("content-type") || "";
        if (contentType.includes("application/json")) {
          const data = await apiRes.json();
          if (Array.isArray(data.rounds) && data.rounds.length > 0 && data.snapshot) {
            return {
              source: data.source || "api",
              rounds: data.rounds,
              snapshot: data.snapshot,
              league: data.league || null
            };
          }
        }
      }
    } catch {
    }
    try {
      const rows = await fetchLnrCalendarRows(sheetId, LNR_CALENDAR_GID);
      if (rows.length > 0) {
        const rounds2 = buildLnrRounds(rows, Date.now());
        let league = null;
        try {
          const { fetchLivePaceAndResults: fetchLivePaceAndResults2 } = await Promise.resolve().then(() => (init_lnrPaceAndResults(), lnrPaceAndResults_exports));
          league = await fetchLivePaceAndResults2(rounds2);
        } catch {
          league = null;
        }
        const activeStandings = league?.standingsBySeries?.[league.defaultStandingsSeriesId]?.classes || null;
        const snapshot2 = buildLnrHomeSnapshot({
          rounds: rounds2,
          seriesId,
          standingsTop: activeStandings ? {
            pro: activeStandings.pro.slice(0, 5).map((d) => ({
              pos: d.position,
              name: d.name,
              points: d.points,
              wins: d.wins,
              podiums: d.podiums,
              car: d.car
            })),
            proam: activeStandings.proam.slice(0, 5).map((d) => ({
              pos: d.position,
              name: d.name,
              points: d.points,
              wins: d.wins,
              podiums: d.podiums,
              car: d.car
            })),
            am: activeStandings.am.slice(0, 5).map((d) => ({
              pos: d.position,
              name: d.name,
              points: d.points,
              wins: d.wins,
              podiums: d.podiums,
              car: d.car
            }))
          } : void 0,
          recentResultsOverride: league?.recentResults || null
        });
        if (league) {
          snapshot2.defaultStandingsSeriesId = league.defaultStandingsSeriesId;
          snapshot2.availableSeries = league.availableSeries;
          snapshot2.standingsBySeries = league.standingsBySeries;
        }
        return { source: "google-sheets", rounds: rounds2, snapshot: snapshot2, league };
      }
    } catch {
    }
    const rounds = getDefaultLnrRounds(Date.now());
    const snapshot = buildLnrHomeSnapshot({ rounds, seriesId });
    return { source: "fallback", rounds, snapshot, league: null };
  })();
  return cachedFeedPromise;
}
function buildLnrHomeSnapshot(params) {
  const {
    rounds,
    seriesId = LNR_DEFAULT_SERIES_ID,
    seasonLabel = "LNR ACC Championship",
    standingsTop = { pro: [], proam: [], am: [] },
    recentResultsOverride = null,
    updatedAt = (/* @__PURE__ */ new Date()).toISOString()
  } = params;
  const nextIdx = rounds.findIndex((r) => r.status === "live" || r.status === "upcoming");
  const resolvedNextIdx = nextIdx >= 0 ? nextIdx : Math.max(0, rounds.length - 1);
  const nextRound = rounds[resolvedNextIdx] || null;
  const timelineStart = Math.max(0, Math.min(resolvedNextIdx - 3, Math.max(0, rounds.length - 10)));
  const timelineSlice = rounds.slice(timelineStart, timelineStart + 10);
  const lastCompleted = [...rounds].reverse().find((r) => r.status === "completed") || null;
  const upcomingRaces = rounds.filter((r) => r.status === "upcoming" && r.id !== nextRound?.id).slice(0, 5).map((r) => ({
    roundNumber: r.roundNumber,
    isSpecialEvent: r.isSpecialEvent,
    roundId: r.id,
    trackKey: r.trackKey,
    trackName: r.trackName,
    seriesName: r.seriesName,
    dateFormatted: r.startAt ? new Intl.DateTimeFormat("en-AU", {
      month: "short",
      day: "numeric",
      timeZone: "Australia/Sydney"
    }).format(new Date(r.startAt)) : "",
    car: r.carName,
    format: r.format
  }));
  const recentResults = recentResultsOverride || (lastCompleted ? {
    roundNumber: lastCompleted.roundNumber,
    isSpecialEvent: lastCompleted.isSpecialEvent,
    roundId: lastCompleted.id,
    seriesName: lastCompleted.seriesName,
    trackName: lastCompleted.trackName,
    format: lastCompleted.format,
    podium: []
  } : null);
  return {
    seriesId,
    seasonLabel,
    nextRound: nextRound ? {
      roundNumber: nextRound.roundNumber,
      isSpecialEvent: nextRound.isSpecialEvent,
      roundId: nextRound.id,
      seriesName: nextRound.seriesName,
      trackKey: nextRound.trackKey,
      trackName: nextRound.trackName,
      carKey: nextRound.carKey,
      carName: nextRound.carName,
      format: nextRound.format,
      startAt: nextRound.startAt,
      sessions: nextRound.sessions,
      status: nextRound.status
    } : null,
    roundTimeline: timelineSlice.map((r) => ({
      roundNumber: r.roundNumber,
      isSpecialEvent: r.isSpecialEvent,
      roundId: r.id,
      trackKey: r.trackKey,
      circuitName: r.trackName,
      seriesName: r.seriesName,
      status: r.id === nextRound?.id ? "next" : r.status
    })),
    upcomingRaces,
    recentResults,
    standingsTop,
    updatedAt
  };
}
var LNR_RAW_ACC_EVENTS, cachedFeedPromise, cachedFeedTimestamp, FEED_CACHE_TTL_MS;
var init_lnrCalendar = __esm({
  "src/services/sync/lnrCalendar.ts"() {
    init_accParser();
    init_mapping();
    LNR_RAW_ACC_EVENTS = [
      { rawDate: "2026-09-03 21:00", game: "ACC", series: "GT2 Marathon Series - Round 9", location: "Kyalami", dow: "Thu", format: "1 Hour" },
      { rawDate: "2026-09-06 21:00", game: "ACC", series: "Camaro Thunder Cup - Round 9", location: "Indianapolis", dow: "Sun", format: "1 Hour" },
      { rawDate: "2026-09-10 21:00", game: "ACC", series: "GT2 Marathon Series - Round 10", location: "COTA", dow: "Thu", format: "1 Hour" },
      { rawDate: "2026-09-13 21:00", game: "ACC", series: "Camaro Thunder Cup - Round 10", location: "COTA", dow: "Sun", format: "1 Hour" },
      { rawDate: "2026-09-20 21:00", game: "ACC", series: "Battle of the Brits", location: "Silverstone", dow: "Sun", format: "2 Hours" },
      { rawDate: "2026-09-24 21:00", game: "ACC", series: "GT3 Triple Crown - Round 1", location: "Monza", dow: "Thu", format: "40 Mins" },
      { rawDate: "2026-09-27 21:00", game: "ACC", series: "Ginetta GT4 Trophy - Round 1", location: "Brands Hatch", dow: "Sun", format: "30 Mins" },
      { rawDate: "2026-10-01 21:00", game: "ACC", series: "GT3 Triple Crown - Round 2", location: "Brands Hatch", dow: "Thu", format: "40 Mins" },
      { rawDate: "2026-10-04 21:00", game: "ACC", series: "Ginetta GT4 Trophy - Round 2", location: "Oulton Park", dow: "Sun", format: "30 Mins" },
      { rawDate: "2026-10-11 21:00", game: "ACC", series: "Mustangs @ the Mountain", location: "Bathurst", dow: "Sun", format: "100 Mins" },
      { rawDate: "2026-10-15 21:00", game: "ACC", series: "GT3 Triple Crown - Round 3", location: "Paul Ricard", dow: "Thu", format: "40 Mins" },
      { rawDate: "2026-10-18 21:00", game: "ACC", series: "Ginetta GT4 Trophy - Round 3", location: "Donington", dow: "Sun", format: "30 Mins" },
      { rawDate: "2026-10-22 21:00", game: "ACC", series: "GT3 Triple Crown - Round 4", location: "Nurburgring", dow: "Thu", format: "40 Mins" },
      { rawDate: "2026-10-25 21:00", game: "ACC", series: "Ginetta GT4 Trophy - Round 4", location: "Zolder", dow: "Sun", format: "30 Mins" },
      { rawDate: "2026-10-29 21:00", game: "ACC", series: "GT3 Triple Crown - Round 5", location: "Imola", dow: "Thu", format: "40 Mins" },
      { rawDate: "2026-11-01 21:00", game: "ACC", series: "Ginetta GT4 Trophy - Round 5", location: "Snetterton", dow: "Sun", format: "30 Mins" },
      { rawDate: "2026-11-05 21:00", game: "ACC", series: "ACC - 6 Hours of Monza", location: "Monza", dow: "Thu", format: "90 Mins" },
      { rawDate: "2026-11-08 21:00", game: "ACC", series: "Ginetta GT4 Trophy - Round 6", location: "Misano", dow: "Sun", format: "30 Mins" },
      { rawDate: "2026-11-12 21:00", game: "ACC", series: "GT3 Triple Crown - Round 6", location: "Misano", dow: "Thu", format: "40 Mins" },
      { rawDate: "2026-11-15 21:00", game: "ACC", series: "Ginetta GT4 Trophy - Round 7", location: "Nurburgring", dow: "Sun", format: "30 Mins" },
      { rawDate: "2026-11-19 21:00", game: "ACC", series: "GT3 Triple Crown - Round 7", location: "Barcelona", dow: "Thu", format: "40 Mins" },
      { rawDate: "2026-11-22 21:00", game: "ACC", series: "Ginetta GT4 Trophy - Round 8", location: "Imola", dow: "Sun", format: "30 Mins" },
      { rawDate: "2026-11-26 21:00", game: "ACC", series: "GT3 Triple Crown - Round 8", location: "Bathurst", dow: "Thu", format: "40 Mins" },
      { rawDate: "2026-11-29 21:00", game: "ACC", series: "Ginetta GT4 Trophy - Round 9", location: "Barcelona", dow: "Sun", format: "30 Mins" },
      { rawDate: "2026-12-03 21:00", game: "ACC", series: "GT3 Triple Crown - Round 9", location: "Silverstone", dow: "Thu", format: "40 Mins" },
      { rawDate: "2026-12-06 21:00", game: "ACC", series: "Ginetta GT4 Trophy - Round 10", location: "Paul Ricard", dow: "Sun", format: "30 Mins" },
      { rawDate: "2026-12-10 21:00", game: "ACC", series: "GT3 Triple Crown - Round 10", location: "Spa", dow: "Thu", format: "40 Mins" },
      { rawDate: "2026-12-13 21:00", game: "ACC", series: "Valenica @ Sunset", location: "Valencia", dow: "Sun", format: "90 Mins" },
      { rawDate: "2026-12-17 21:00", game: "ACC", series: "Raging Bulls Cup - Round 1", location: "Bathurst", dow: "Thu", format: "40 Mins" },
      { rawDate: "2026-12-20 21:00", game: "ACC", series: "GT4 World Tour- Alpine - Round 1", location: "Brands Hatch", dow: "Sun", format: "30 Mins" },
      { rawDate: "2027-01-03 21:00", game: "ACC", series: "New Year 100", location: "Suzuka", dow: "Sun", format: "" },
      { rawDate: "2027-01-07 21:00", game: "ACC", series: "Raging Bulls Cup - Round 2", location: "Brands Hatch", dow: "Thu", format: "40 Mins" },
      { rawDate: "2027-01-10 21:00", game: "ACC", series: "GT4 World Tour Aston Martin - Round 2", location: "Silverstone", dow: "Sun", format: "30 Mins" }
    ];
    cachedFeedPromise = null;
    cachedFeedTimestamp = 0;
    FEED_CACHE_TTL_MS = 60 * 1e3;
  }
});
init_lnrCalendar();
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  LNR_RAW_ACC_EVENTS,
  buildLnrHomeSnapshot,
  buildLnrRounds,
  fetchLiveLnrFeed,
  fetchLnrCalendarRows,
  getDefaultLnrRounds,
  parseCsv,
  splitCsvLine
});
