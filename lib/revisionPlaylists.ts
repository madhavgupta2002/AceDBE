/** YouTube playlists of our own revision videos, one video per module (`videos[0]` = Module 1). Subjects without one are left out. */
export interface RevisionPlaylist {
  playlistId: string;
  videos: string[];
}

const REVISION_PLAYLISTS: Record<string, RevisionPlaylist> = {
  OM41x: {
    playlistId: 'PLfcAGkts-eEg',
    videos: ['SkRbjou4_nw', 'pCvcuX9HE3E', 'XGrDLZhuOZQ', 'Ly0reqq_ExY'],
  },
  DS41x: {
    playlistId: 'PLSBF68ZLDZ7M',
    videos: ['U3GVkd8Nwo8', 'Y8pWSJ0rMn0', 't4fMkAgdm2o', 'sdElXBjPP5U'],
  },
  ST41x: {
    playlistId: 'PLc3_AMje79iU',
    videos: ['7mwBl1gNy-k', '0o4aLsPdF88', 'PK2zsW6dsHc', 'fDsEvpeblI0', 'Y3Q_C8MA9S8', 'KiNHjCmbfTE', 'dM8P4prn1AI', 'nsrNzj8_NC4'],
  },
  OB41x: {
    playlistId: 'PLXURPj1gOLZU',
    videos: ['RWfOldYhfg8', 'ACqnf5NT0MQ', 'WlnU0CzVe74', '3cCkhfCaIEY', 'ngXiWsIYC1A', 'i5cFPwAP2nk', 'rX5JIqca2Kg', 'LHiMKE-NuX8'],
  },
  MK41x: {
    playlistId: 'PLB7UKRpKtbiU',
    videos: ['3zBMpCZONS4', 'MThWo2jDDLw', 'sXRGqEgvGtk', 'OgDE9qZ4y_k', 'rQ4w1rbgeZE', 'o5QzRpq7yD4', 'plTiy3WO7bo', 'GxChqcQHMmc'],
  },
  MD42x: {
    playlistId: 'PLa9yeKIzh_-Q',
    videos: ['9v4c_1RwPNY', 'gilRwl4CI-M', '5e-ZNXik6lc', 'P-DTBoCuIN0'],
  },
};

export const getRevisionPlaylist = (subjectCode: string): RevisionPlaylist | undefined => REVISION_PLAYLISTS[subjectCode];
