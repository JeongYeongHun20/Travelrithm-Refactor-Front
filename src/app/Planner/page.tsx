'use client'
import * as React from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import FirstSection from '@/components/PlanSection/FirstSection';
import SecondSection from '@/components/PlanSection/SecondSection';
import ThridSection from '@/components/PlanSection/ThirdSection';
import { MobileStepper, useTheme } from '@mui/material';
import TopNavbar from '@/components/Buttons/ButtonAppbar';
import ArrowCircleLeftOutlinedIcon from '@mui/icons-material/ArrowCircleLeftOutlined';
import ArrowCircleRightOutlinedIcon from '@mui/icons-material/ArrowCircleRightOutlined';
import FourthSection from '@/components/PlanSection/FourthSection';
import { getCategoryAtom, getCountAtom, getLocationAtom, getMovementAtom, getPurposeAtom, getTasteAtom } from '@/store/selectors/questionSelector';
import { useAtom } from 'jotai';

const steps = [
    {   index :'1',
        elemnet : <FirstSection/>
    },
    {
        index: '2',
        elemnet: <SecondSection/>
    },
    {
        index: '3',
        elemnet: <ThridSection/>
    },
    {
        index : '4',
        elemnet : <FourthSection />
    }
    ];

const Planner = () =>  {
    const theme = useTheme();
    const [activeStep, setActiveStep] = React.useState(0);
    const maxSteps = steps.length;
    const [count] = useAtom(getCountAtom);
    const [location] = useAtom(getLocationAtom);
    const [category] = useAtom(getCategoryAtom);
    const [taste] = useAtom(getTasteAtom);
    const [purpose] = useAtom(getPurposeAtom);
    const [movement] = useAtom(getMovementAtom);

    const isStepThreeValid = [count, location, category, taste, purpose, movement].every(v => v !== '');

  
    const handleNext = () => {
        if (activeStep === 2 && !isStepThreeValid) {
            alert('모든 항목을 입력해주세요!');
            return
        }
        setActiveStep((prevActiveStep) => prevActiveStep + 1);
    };
  
    const handleBack = () => {
        setActiveStep((prevActiveStep) => prevActiveStep - 1);
    };
  
    return (
        <>

            <Box sx={{ display:'flex', flexDirection:'column', mt:'200px', mb: '120px' }}>
                <MobileStepper variant="text" steps={maxSteps} position="static" sx={{mb : '40px', mt:'20px'}}  activeStep={activeStep}
                    nextButton={
                        <Button size="small" onClick={handleNext} disabled={activeStep === maxSteps - 1} >
                            {theme.direction === 'rtl' ? (
                                <ArrowCircleLeftOutlinedIcon  sx={{fontSize: '50px'}}/>
                            ) : (
                                <ArrowCircleRightOutlinedIcon  sx={{fontSize: '50px'}}/>
                            )}
                        </Button>
                    }
                backButton={
                    <Button size="small" onClick={handleBack} disabled={activeStep === 0}>
                        {theme.direction === 'rtl' ? (
                            <ArrowCircleRightOutlinedIcon sx={{fontSize: '50px'}}/>
                        ) : (
                            <ArrowCircleLeftOutlinedIcon sx={{fontSize: '50px'}} />
                        )}
                    </Button>
                }
                />

                <Box sx={{ width: '100%'}}>
                    {steps[activeStep].elemnet}
                </Box>


            </Box>

        </>
    );
}


export default Planner