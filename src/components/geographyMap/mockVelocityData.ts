export function createDeterministicWindData(seed = 1) {
  const longitude1 = -15;
  const latitude1 = 72;
  const dx = 1;
  const dy = 1;
  const nx = 61;
  const ny = 43;

  const uData: number[] = [];
  const vData: number[] = [];

  const s = seed % 10000;

  for (let y = 0; y < ny; y++) {
    const latitude = latitude1 - y * dy;
    for (let x = 0; x < nx; x++) {
      const longitude = longitude1 + x * dx;

      const u =
        Math.sin(longitude * 0.18 + s * 0.37) * Math.cos(latitude * 0.18 - s * 0.21) * 7 +
        Math.sin((longitude + latitude) * 0.42 + s * 0.73) * 4.5 +
        Math.cos(longitude * 0.85 - latitude * 0.75 + s * 1.13) * 2.5;

      const v =
        Math.cos(longitude * 0.18 - s * 0.29) * Math.sin(latitude * 0.18 + s * 0.43) * 7 +
        Math.cos((longitude - latitude) * 0.42 - s * 0.61) * 4.5 +
        Math.sin(longitude * 0.85 + latitude * 0.75 - s * 0.97) * 2.5;

      uData.push(Number(u.toFixed(2)));
      vData.push(Number(v.toFixed(2)));
    }
  }

  const sharedHeader = {
    longitude1,
    latitude1,
    dx,
    dy,
    nx,
    ny,
    refTime: '2026-01-01 00:00:00',
    forecastTime: 0,
  };

  return [
    {
      header: {
        ...sharedHeader,
        parameterCategory: 2,
        parameterNumber: 2,
      },
      data: uData,
    },
    {
      header: {
        ...sharedHeader,
        parameterCategory: 2,
        parameterNumber: 3,
      },
      data: vData,
    },
  ];
}
