import { Box, Button, Chip, TextField, Typography, Modal} from "@mui/material";
import DirectionsBusFilledOutlinedIcon from '@mui/icons-material/DirectionsBusFilledOutlined'
import CheckIcon from '@mui/icons-material/Check';
import { StaticImageData } from "next/image";
import { Dispatch, SetStateAction, useEffect, useState } from "react";
import AddCircleOutlineOutlinedIcon from '@mui/icons-material/AddCircleOutlineOutlined'
import RemoveCircleOutlineOutlinedIcon from '@mui/icons-material/RemoveCircleOutlineOutlined'
import MapModal from "../Modal/MapModal";
import FirstModal from "./BusModal/FirstModal";
import SecondModal from './BusModal/SecondModal';
import ThirdModal from './BusModal/ThirdModal';
import { CommonResponseDtos } from "@/app/PlanResult/page";
import RecomendModal from "../Modal/RecomendModal";
import api from "@/axios/api";
import { title } from "process";
import { useRouter } from "next/navigation";
import { convertToPlaceDtoList, mapCompanionTypeToEnum, mapTravelPurposeToEnum, mapTravelTasteToEnum } from "@/function/transformEvents";

export interface PlaceRight {
    day: number
    content:{
        keyword: string,
        locations: {
            x: number,
            y: number,
        },
        img: string,
        description: string,
        category : string
    }[]
  }
  
  interface PlanResultProps {
    placesRight: PlaceRight[]
    setNumber: Dispatch<SetStateAction<number>>
    number: number
    setPlaces: Dispatch<SetStateAction<PlaceRight[]>>
    commonResponseDtos : {
        [category: string] : CommonResponseDtos[]
    }
  }

type DayPlacesMap = {
  [day: number]: CommonResponseDtos[];
};

const PlanResultRigthSection = ({ ...props}: PlanResultProps) => {
    const router = useRouter()
    const [editingDay, setEditingDay] = useState<number | null>(null)
    const [open, setOpen] = useState(false);
    const [idxNum , setIdxNum] = useState<number>()
    const [iNum , setINum] = useState<number>()
    const [dayMap, setDayMap] = useState<PlaceRight[]>(props.placesRight);
    const [recommendedPlace, setRecommendedPlace] = useState<{[category : string] : CommonResponseDtos[]}>(props.commonResponseDtos)
    const [recomendOpen, setRecomendOpen] = useState(false)
    const [selectedPlaces, setSelectedPlaces] = useState<DayPlacesMap>({});
    const [selectedDay, setSelectedDay] = useState<number | null>(null);
    const [currentCategoryPlaces, setCurrentCategoryPlaces] = useState<CommonResponseDtos[]>([]);

    const [openFirstModal, setOpenFirstModal] = useState(false);
    const handleOpenFirstModal = () => setOpenFirstModal(true);
    const handleCloseFirstModal = () => setOpenFirstModal(false);

    const [openSecondModal, setOpenSecondModal] = useState(false);
    const [secondModalProps, setSecondModalProps] = useState<{
        departureId: string | null;
        arrivalId: string | null;
        departureName: string | null;
        arrivalName: string | null;
        departureType: string | null;
        arrivalType: string | null;
    } | null>(null);

    const [openThirdModal, setOpenThirdModal] = useState(false);
    const [thirdModalProps, setThirdModalProps] = useState<{
        departureId: string;
        arrivalId: string;
        depPlandTime: string;
        departureName: string;
        arrivalName: string;
        departureType: string;
    } | null>(null);

    const handleOpenSecondModal = (
        departureId: string,
        arrivalId: string,
        departureName: string,
        arrivalName: string,
        departureType: string,
        arrivalType: string
    ) => {
        setSecondModalProps({
            departureId,
            arrivalId,
            departureName,
            arrivalName,
            departureType,
            arrivalType,
        });
        setOpenSecondModal(true);
        handleCloseFirstModal(); 
    };

    const handleCloseSecondModalAndReopenFirst = () => {
        setOpenSecondModal(false); 
        setSecondModalProps(null); 
        setOpenFirstModal(true);  
    };

    const handleOpenThirdModal = (
        departureId: string,
        arrivalId: string,
        depPlandTime: string,
        departureName: string,
        arrivalName: string,
        departureType: string
    ) => {
        setThirdModalProps({
            departureId,
            arrivalId,
            depPlandTime,
            departureName,
            arrivalName,
            departureType,
        });
        setOpenThirdModal(true);
        setOpenSecondModal(false); 
    };

    const handleCloseThirdModal = () => {
        setOpenThirdModal(false);
        setThirdModalProps(null); 
    };
    
    const handleOpen = (idx: number, i: number) => {
      setIdxNum(idx)
      setINum(i)
      setOpen(true)
    };

    useEffect(() => {
        props.setPlaces(dayMap)
    },[dayMap])

    useEffect(() => {
        setDayMap(props.placesRight);
        setRecommendedPlace(props.commonResponseDtos)
    }, [props.placesRight, props.commonResponseDtos]);

    const onClick = (i : number) => {
        props.setNumber(i)
    }

    const editClick = (i:number) => {
        setEditingDay(i)
    }

    const confrimClick = () => {
        setEditingDay(null)
    }

    const handleCategoryClick = (day: number, categoryPlaces: CommonResponseDtos[]) => {
        setSelectedDay(day-1);
        setCurrentCategoryPlaces(categoryPlaces);
        setRecomendOpen(true);
    };
    const handleModalConfirm = (day: number, selected: CommonResponseDtos[]) => {
        setSelectedPlaces((prev) => {
            const prevPlaces = prev[day] || [];

            const currentCategoryIds = new Set(currentCategoryPlaces.map((p) => p.contentid));

            const remainingPlaces = prevPlaces.filter(
                (p) => !currentCategoryIds.has(p.contentid)
            );

            // 현재 선택된 장소들과 병합
            return {
            ...prev,
            [day]: [...remainingPlaces, ...selected],
            };
        });
    };

    const totalSelected = Object.values(selectedPlaces).reduce(
        (sum, arr) => sum + arr.length,
        0
    );

    const confirm = async() => {
        const cookieData = localStorage.getItem('travel_info');
        var travelInfo
        if (cookieData) {
            travelInfo = JSON.parse(cookieData)
            console.log("travelInfo", travelInfo)
        }
        const placeDto = convertToPlaceDtoList(dayMap)
        console.log("placeDto", placeDto)
        const regionName = travelInfo.location
        const name = await api.get(`${process.env.NEXT_PUBLIC_LOCAL_BACK_KEY}/region/name/${regionName}`)
        console.log(name.data[0].regionId)
        const data = {
            regionId:name.data[0].regionId,
            startDate : travelInfo.startDate,
            endDate: travelInfo.endDate,
            transportMode : travelInfo.movement,
            placesDto : placeDto,  // back 맞춰주어야 함
            companionCount : travelInfo.count,
            companionType : mapCompanionTypeToEnum(travelInfo.category),
            travelTaste : mapTravelPurposeToEnum(travelInfo.taste),
            travelPurpose : mapTravelTasteToEnum(travelInfo.purpose),
            startTime: "09:00" 
        }
        console.log('data', data)
        const res = await api.post(`${process.env.NEXT_PUBLIC_LOCAL_BACK_KEY}/plan/createPlan`, data)
        router.push('/Main')
    }

    const goFinally = () => {
        const Finally = {
            dayMap,
            selectedPlaces
        }

        localStorage.setItem('Finally', JSON.stringify(Finally));
        router.push('/PlanFinallyResult')  
    }

    return (
        <>
            <Box sx={{display:'flex', flexDirection:'row', gap:'10px', justifyContent:'center', alignItems:'center'}}>  
                <CheckIcon/>
                <Typography sx={{fontWeight:600, fontSize:'20px'}}>결과를 확인해주세요</Typography>
            </Box>

            <Box sx={{display:"flex", gap:'10px', width:'50%', justifyContent:'center', mt:'50px'}}>
                {dayMap.map((item,i) => (
                    props.number == item.day 
                    ?
                    <Box key={item.day+"chip"+i} onClick={() => onClick(item.day)}>
                        <Chip size="small"  sx={{backgroundColor:'#A7E2F8',}} label={item.day+"일차"} variant="outlined"/>
                    </Box>
                    :
                    <Box key={item.day+"chip"} onClick={() => onClick(item.day)}>
                        <Chip size="small" onClick={() => onClick(item.day)} sx={{backgroundColor:'#DBDBDB',}} label={item.day+"일차"} variant="outlined"/>
                    </Box>
                ))}
            </Box>

            <Box onClick={handleOpenFirstModal} 
                sx={{display:'flex', justifyContent:'end', width:'80%', mt: '50px', cursor: 'pointer'}}>
                <DirectionsBusFilledOutlinedIcon/>
                <Typography>버스 조회</Typography>
            </Box>
            
            <Box sx={{display:'flex', flexDirection:'column', gap:'100px'}}>
                {dayMap.map((item, i) => (
                    <Box key={`day-${item.day}-${i}`} sx={{display:'flex', flexDirection:'row', justifyContent:'center', alignItems:'center', gap:'10px'}}>
                        <Box key={i+item.day} sx={{borderRadius:"20px", border: '1px solid #DBDBDB', width:'70%'}}>
                            <Box sx={{display:'flex', flexDirection: 'row', justifyContent:'space-around', m:'20px'}}>
                                <Typography>{item.day + "일차"}</Typography>

                                <Box sx={{display:'flex', flexDirection:'column', width:'40%'}}>
                                {item.content.map((coitem, j) => (
                                    <Box key={`content-${coitem.keyword}--${j}`}>
                                        <Box key={`content-${coitem.keyword}-${coitem.locations.x}-${coitem.locations.y}-${j}`} sx={{ display: 'flex', flexDirection: 'row', alignItems: 'center', }}>
                                            {editingDay === item.day ?
                                            <TextField size="small" value={coitem.keyword} sx={{pb:'10px'}} onClick={() => handleOpen(item.day, j)} 
                                                onChange={(e) => {
                                                    const newPlaces = dayMap.map(day => ({
                                                        ...day,
                                                        content: day.content.map(place => ({ ...place })),
                                                      }));
                                                      newPlaces[i].content[j].keyword = e.target.value;
                                                      props.setPlaces(newPlaces);
                                                }} />
                                            :   
                                                <TextField size="small" value={coitem.keyword} sx={{pb:'10px'}} disabled/>
                                            }
                                            <MapModal open={open} setOpen={setOpen} setDayMap={setDayMap} idx={idxNum} i={iNum}/>
                                            {editingDay === item.day && (
                                                <Box sx={{cursor:'pointer'}}>
                                                    <RemoveCircleOutlineOutlinedIcon
                                                    onClick={() => {
                                                        const newPlaces = dayMap.map(day => ({
                                                            ...day,
                                                            content: day.content.map(place => ({ ...place })),
                                                          }));
                                                        newPlaces[i].content.splice(j, 1);
                                                        props.setPlaces(newPlaces);
                                                    }}
                                                    />
                                                </Box>
                                            )}
                                        </Box>
                                        <Box sx={{display:'flex', justifyContent:'center', alignItems:'center'}}>
                                            {editingDay === item.day && (
                                                <Box sx={{cursor:'pointer'}}>
                                                    <AddCircleOutlineOutlinedIcon
                                                    onClick={() => {
                                                        const newPlaces = [...dayMap];
                                                        newPlaces[i].content.splice(j + 1, 0, {
                                                        keyword: '',
                                                        locations : {
                                                            x: 0,
                                                            y: 0,
                                                        },
                                                        img: "", 
                                                        description: '',
                                                        category : "",
                                                        });
                                                        props.setPlaces(newPlaces);
                                                    }}
                                                    />
                                                </Box>
                                            )}
                                        </Box>
                                    </Box>
                                    ))}
                                </Box>
                            </Box>

                        <Box sx={{borderTop : '1px solid #DBDBDB'}}>
                            <Typography sx={{textAlign:'center', mt:'20px'}}>추천 장소</Typography>

                            <Box sx={{display:'flex', flexDirection: 'row', justifyContent:'space-around', m:'20px'}}>
                                {Object.entries(recommendedPlace).map(([category, place]) => (
                                    <Box key={category}>
                                        <Box  sx={{cursor:'pointer'}} onClick={() => handleCategoryClick(item.day, recommendedPlace[category])}>
                                            <Typography>{category}</Typography>
                                        </Box>
                                        <RecomendModal day={selectedDay} open={recomendOpen} selectedPlaces={selectedPlaces} setOpen={setRecomendOpen} category={category} rePlaces={currentCategoryPlaces}  onConfirm={handleModalConfirm}/>

                                    </Box>
                                ))}
                            </Box>
                        </Box>


                        </Box>
                        {editingDay === item.day 
                        ?
                        <Box>
                            <Button size="small" onClick={confrimClick} sx={{height:'20px',backgroundColor:'#A7E2F8', color:'black'}}>완료</Button>
                        </Box>
                        :
                        <Box>
                            <Button size="small" onClick={() => editClick(item.day)} sx={{height:'20px',backgroundColor:'#D0D0D0', color:'black'}}>편집</Button>
                        </Box>
                        }
                    </Box>
                ))}

            </Box>

            {/* <Box sx={{display:'flex', justifyContent:'center', alignItems:'center', mt:'100px'}}>
                {totalSelected > 0 ?
                    <Box sx={{borderRadius:"20px", border: '1px solid #DBDBDB', width:'80%',}}>
                        <Typography sx={{textAlign:'center'}}>선택한 추천 장소</Typography>

                        <Box sx={{display:'flex', flexDirection: 'row', justifyContent:'space-around', m:'20px'}}>
                            {Object.entries(selectedPlaces).map(([category, dtos]) => (
                                <Box key={category} sx={{display:'flex', flexDirection:'column'}}>
                                    <Typography >{category}</Typography>

                                    {dtos.map((item, i) => (
                                        <Box key={item.title}>
                                            <Typography>{item.title}</Typography>
                                        </Box>
                                    ))}
                                </Box>
                                
                            ))}
                        </Box>
                    </Box>
                : 
                    <></>
                }
            </Box> */}

            <Box sx={{display:'flex', justifyContent:'center', alignItems:'center', mt:'100px'}}>
                {totalSelected > 0 ?
                    <Button sx={{backgroundColor:'#A7E2F8', color:'black'}} size="small" onClick={goFinally}>경로 재설정</Button>
                : 
                    <Button sx={{backgroundColor:'#A7E2F8', color:'black'}} size="small" onClick={confirm}>완료</Button>
                }
            </Box>

            <Modal
                open={openFirstModal}
                onClose={handleCloseFirstModal}
                aria-labelledby="first-modal-title"
                aria-describedby="first-modal-description">
                <Box sx={{
                    position: 'absolute' as 'absolute',
                    top: '50%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                    width: '30rem', 
                    bgcolor: 'background.paper',
                    height:'80%'
                }}>
                    <FirstModal 
                        onClose={handleCloseFirstModal} 
                        onNext={handleOpenSecondModal}
                    /> 
                </Box>
            </Modal>

            <Modal
                open={openSecondModal}
                onClose={handleCloseSecondModalAndReopenFirst} 
                aria-labelledby="second-modal-title"
                aria-describedby="second-modal-description">
                <Box sx={{
                    position: 'absolute' as 'absolute',
                    top: '50%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                    width: '30rem', 
                    bgcolor: 'background.paper',
                    height:'80%'}}>
                    {secondModalProps && (
                        <SecondModal 
                            onBack={handleCloseSecondModalAndReopenFirst}
                            onNext={handleOpenThirdModal}
                            onClose={() => setOpenSecondModal(false)} 
                            departureId={secondModalProps.departureId}
                            arrivalId={secondModalProps.arrivalId}
                            departureName={secondModalProps.departureName}
                            arrivalName={secondModalProps.arrivalName}
                            departureType={secondModalProps.departureType}
                            arrivalType={secondModalProps.arrivalType}/>)}
                </Box>
            </Modal>
            <Modal
                open={openThirdModal}
                onClose={handleCloseThirdModal}
                aria-labelledby="third-modal-title"
                aria-describedby="third-modal-description"
            >
                <Box sx={{
                    position: 'absolute' as 'absolute',
                    top: '50%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                    width: '30rem', 
                    bgcolor: 'background.paper',
                    boxShadow: 24,
                }}>
                    {thirdModalProps && (
                        <ThirdModal 
                            onClose={handleCloseThirdModal} 
                            onBack={() => { 
                                handleCloseThirdModal(); 
                                setOpenSecondModal(true); 
                            }}
                            departureId={thirdModalProps.departureId}
                            arrivalId={thirdModalProps.arrivalId}
                            depPlandTime={thirdModalProps.depPlandTime}
                            departureName={thirdModalProps.departureName}
                            arrivalName={thirdModalProps.arrivalName}
                            departureType={thirdModalProps.departureType}
                        />
                    )}
                </Box>
            </Modal>        
        </>
    )
}

export default PlanResultRigthSection