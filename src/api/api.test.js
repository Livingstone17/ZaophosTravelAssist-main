import axios from 'axios';
import { getPlacesData } from './api';

jest.mock('axios');

describe('getPlacesData', () => {
  const originalUrl = process.env.REACT_APP_PLACES_API_URL;

  afterEach(() => {
    process.env.REACT_APP_PLACES_API_URL = originalUrl;
    jest.clearAllMocks();
  });

  it('requires a server-side proxy URL', async () => {
    delete process.env.REACT_APP_PLACES_API_URL;

    await expect(
      getPlacesData('restaurants', { lat: 1, lng: 2 }, { lat: 3, lng: 4 })
    ).rejects.toThrow('server-side proxy');
  });

  it('requests places through the proxy with bounds', async () => {
    process.env.REACT_APP_PLACES_API_URL = '/api/places';
    axios.get.mockResolvedValue({ data: { data: [{ name: 'Test Place' }] } });
    const controller = new AbortController();

    await expect(
      getPlacesData(
        'hotels',
        { lat: 1, lng: 2 },
        { lat: 3, lng: 4 },
        controller.signal
      )
    ).resolves.toEqual([{ name: 'Test Place' }]);

    expect(axios.get).toHaveBeenCalledWith('/api/places', {
      params: {
        type: 'hotels',
        bl_latitude: 1,
        bl_longitude: 2,
        tr_longitude: 4,
        tr_latitude: 3
      },
      signal: controller.signal
    });
  });
});
