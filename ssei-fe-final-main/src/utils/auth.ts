import { create } from 'zustand'
import { persist } from 'zustand/middleware'


export interface ISiteInfo {
  sitename: string
  username: string
  firstname: string
  lastname: string
  fullname: string
  lang: string
  userid: number
  siteurl: string
  userpictureurl: string
  functions: Array<{ name: string; version: string }>
  downloadfiles: number
  uploadfiles: number
  release: string
  version: string
  mobilecssurl: string
  advancedfeatures: Array<{ name: string; value: number }>
  usercanmanageownfiles: boolean
  userquota: number
  usermaxuploadfilesize: number
  userhomepage: number
  userprivateaccesskey: string
  siteid: number
  sitecalendartype: string
  usercalendartype: string
  userissiteadmin: boolean
  theme: string
  limitconcurrentlogins: number
  usersessionscount: number
  token?: string 
}

export interface IExtendedUserProfile {
  id: number
  username: string
  firstname: string
  lastname: string
  fullname: string
  email: string
  phone1?: string
  phone2?: string
  city?: string
  country?: string
  description?: string
  profileimageurlsmall?: string
  profileimageurl?: string
  customfields?: Array<{
    name: string
    shortname: string
    type: string
    value: string
  }>
}

interface AuthState {
  siteInfo: null | ISiteInfo
  token: string | null
  isAuthenticated: boolean
  login: (data: any) => void
  logout: () => void
  setSiteInfo: (siteInfo: ISiteInfo) => void
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      siteInfo: null,
      isAuthenticated: false,
      token: null,
      login: (data) =>
        set({
          ...data,
          isAuthenticated: true,
        }),
      logout: () =>
        set({
          siteInfo: null,
          isAuthenticated: false,
          token:null
        }),
      setSiteInfo: (siteInfo) =>
        set(() => ({ siteInfo })),
    }),
    {
      name: 'AUTH_STORE',
    }
  )
)