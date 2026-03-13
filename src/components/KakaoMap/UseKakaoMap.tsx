import { useKakaoLoader as useKakaoLoaderOrigin } from "react-kakao-maps-sdk"

export default function useKakaoLoader() {
  useKakaoLoaderOrigin({
    appkey: '4e74bbbf0abb4950d5f73fd0ec6f7e4e',
    libraries: ["clusterer", "drawing", "services"],
  })
}
