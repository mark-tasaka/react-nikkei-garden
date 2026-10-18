// src/GalleryPage.tsx
import React, { useState, useCallback } from 'react';
import './css/Gallery.css';

import img1  from './img/gallery/galleryMay2026/nikkeiGarden1.JPG';
import img2  from './img/gallery/galleryMay2026/nikkeiGarden2.JPG';
import img3  from './img/gallery/galleryMay2026/nikkeiGarden3.JPG';
import img4  from './img/gallery/galleryMay2026/nikkeiGarden4.JPG';
import img5  from './img/gallery/galleryMay2026/nikkeiGarden5.JPG';
import img6  from './img/gallery/galleryMay2026/nikkeiGarden6.JPG';
import img7  from './img/gallery/galleryMay2026/nikkeiGarden7.JPG';
import img8  from './img/gallery/galleryMay2026/nikkeiGarden8.JPG';
import img9  from './img/gallery/galleryMay2026/nikkeiGarden9.JPG';
import img10 from './img/gallery/galleryMay2026/nikkeiGarden10.JPG';
import img11 from './img/gallery/galleryMay2026/nikkeiGarden11.JPG';
import img12 from './img/gallery/galleryMay2026/nikkeiGarden12.JPG';

import spring2026_1  from './img/gallery/galleryJune2026/spring2026-1.jpeg';
import spring2026_2  from './img/gallery/galleryJune2026/spring2026-2.jpeg';
import spring2026_3  from './img/gallery/galleryJune2026/spring2026-3.jpeg';
import spring2026_4  from './img/gallery/galleryJune2026/spring2026-4.jpeg';
import spring2026_5  from './img/gallery/galleryJune2026/spring2026-5.jpeg';
import spring2026_6  from './img/gallery/galleryJune2026/spring2026-6.jpeg';
import spring2026_7  from './img/gallery/galleryJune2026/spring2026-7.jpeg';
import spring2026_8  from './img/gallery/galleryJune2026/spring2026-8.jpeg';
import spring2026_9  from './img/gallery/galleryJune2026/spring2026-9.jpeg';
import spring2026_10 from './img/gallery/galleryJune2026/spring2026-10.jpeg';
import spring2026_11 from './img/gallery/galleryJune2026/spring2026-11.jpeg';
import spring2026_12 from './img/gallery/galleryJune2026/spring2026-12.jpeg';
import spring2026_13 from './img/gallery/galleryJune2026/spring2026-13.jpeg';
import spring2026_14 from './img/gallery/galleryJune2026/spring2026-14.jpeg';
import spring2026_15 from './img/gallery/galleryJune2026/spring2026-15.jpeg';
import spring2026_16 from './img/gallery/galleryJune2026/spring2026-16.jpeg';

import july2026_1  from './img/gallery/galleryJuly2026/july2026-1.jpg';
import july2026_2  from './img/gallery/galleryJuly2026/july2026-2.jpg';
import july2026_3  from './img/gallery/galleryJuly2026/july2026-3.jpg';
import july2026_4  from './img/gallery/galleryJuly2026/july2026-4.jpg';
import july2026_5  from './img/gallery/galleryJuly2026/july2026-5.jpg';
import july2026_6  from './img/gallery/galleryJuly2026/july2026-6.jpg';
import july2026_7  from './img/gallery/galleryJuly2026/july2026-7.jpg';
import aug2026_1  from './img/gallery/galleryJuly2026/aug2026_1.jpeg';

import panel2026_1 from './img/gallery/galleryPanels2026/panel2026-1.jpeg';
import panel2026_2 from './img/gallery/galleryPanels2026/panel2026-2.jpeg';
import panel2026_3 from './img/gallery/galleryPanels2026/panel2026-3.jpeg';
import panel2026_4 from './img/gallery/galleryPanels2026/panel2026-4.jpeg';
import panel2026_5 from './img/gallery/galleryPanels2026/panel2026-5.jpeg';
import panel2026_6 from './img/gallery/galleryPanels2026/panel2026-6.jpeg';
import panel2026_7 from './img/gallery/galleryPanels2026/panel2026-7.jpeg';
import panel2026_8 from './img/gallery/galleryPanels2026/panel2026-8.jpeg';
import panel2026_9 from './img/gallery/galleryPanels2026/panel2026-9.jpeg';
import panel2026_10 from './img/gallery/galleryPanels2026/panel2026-10.jpeg';
import panel2026_11 from './img/gallery/galleryPanels2026/panel2026-11.jpeg';
import panel2026_12 from './img/gallery/galleryPanels2026/panel2026-12.jpeg';
import panel2026_13 from './img/gallery/galleryPanels2026/panel2026-13.jpeg';

import tribute_1 from './img/gallery/tributePlaques/tributePlaques_1.jpeg';
import tribute_2 from './img/gallery/tributePlaques/tributePlaques_2.jpeg';
import tribute_3 from './img/gallery/tributePlaques/tributePlaques_3.jpeg';
import tribute_4 from './img/gallery/tributePlaques/tributePlaques_4.jpeg';
import tribute_5 from './img/gallery/tributePlaques/tributePlaques_5.jpeg';
import tribute_6 from './img/gallery/tributePlaques/tributePlaques_6.jpeg';
import tribute_7 from './img/gallery/tributePlaques/tributePlaques_7.jpeg';
import tribute_8 from './img/gallery/tributePlaques/tributePlaques_8.jpeg';
import tribute_9 from './img/gallery/tributePlaques/tributePlaques_9.jpeg';
import tribute_10 from './img/gallery/tributePlaques/tributePlaques_10.jpeg';
import tribute_11 from './img/gallery/tributePlaques/tributePlaques_11.jpeg';
import tribute_12 from './img/gallery/tributePlaques/tributePlaques_12.jpeg';
import tribute_13 from './img/gallery/tributePlaques/tributePlaques_13.jpeg';
import tribute_14 from './img/gallery/tributePlaques/tributePlaques_14.jpeg';
import tribute_9a from './img/gallery/tributePlaques/tributePlaques_9a.jpeg';
import tribute_10a from './img/gallery/tributePlaques/tributePlaques_10a.jpeg';
import tribute_11a from './img/gallery/tributePlaques/tributePlaques_11a.jpeg';
import tribute_12a from './img/gallery/tributePlaques/tributePlaques_12a.jpeg';
import tribute_13a from './img/gallery/tributePlaques/tributePlaques_13a.jpeg';
import tribute_15 from './img/gallery/tributePlaques/tributePlaques_15.jpeg';
import tribute_16 from './img/gallery/tributePlaques/tributePlaques_16.jpeg';

import nikkeiPark_1 from './img/gallery/nikkeiPark/nikkeiPark_1.jpg';
import nikkeiPark_2 from './img/gallery/nikkeiPark/nikkeiPark_2.jpg';
import nikkeiPark_3 from './img/gallery/nikkeiPark/nikkeiPark_3.jpg';
import nikkeiPark_4 from './img/gallery/nikkeiPark/nikkeiPark_4.jpg';
import nikkeiPark_5 from './img/gallery/nikkeiPark/nikkeiPark_5.jpg';
import nikkeiPark_5a from './img/gallery/nikkeiPark/nikkeiPark_5a.jpg';
import nikkeiPark_6 from './img/gallery/nikkeiPark/nikkeiPark_6.jpg';
import nikkeiPark_7 from './img/gallery/nikkeiPark/nikkeiPark_7.jpg';
import nikkeiPark_8 from './img/gallery/nikkeiPark/nikkeiPark_8.jpg';
import nikkeiPark_9 from './img/gallery/nikkeiPark/nikkeiPark_9.jpg';
import nikkeiPark_10 from './img/gallery/nikkeiPark/nikkeiPark_10.jpg';
import nikkeiPark_11 from './img/gallery/nikkeiPark/nikkeiPark_11.jpg';
import nikkeiPark_12 from './img/gallery/nikkeiPark/nikkeiPark_12.png';

import misc_1  from './img/gallery/misc/ohairi-park-1.JPG';
import misc_2  from './img/gallery/misc/ohairi-park-2.JPG';
import misc_3  from './img/gallery/misc/building2.png';
import misc_4  from './img/gallery/misc/building2back.png';
import misc_5  from './img/gallery/misc/building4.JPG';
import misc_6  from './img/gallery/misc/nikkeiWomen.jpg';
import misc_7  from './img/gallery/misc/Sacred_Heart.jpg';
import misc_8  from './img/gallery/misc/firehall.jpg';
import misc_9  from './img/gallery/misc/building5.JPG';
import misc_10 from './img/gallery/misc/building7.JPG';
import misc_11 from './img/gallery/misc/building11.JPG';
import misc_12 from './img/gallery/misc/greenwood-1.jpg';
import misc_13 from './img/gallery/misc/greenwood-2.jpg';
import misc_14 from './img/gallery/misc/greenwood-3.jpg';
import misc_15 from './img/gallery/misc/greenwood-4.jpg';
import misc_16 from './img/gallery/misc/greenwood-5.jpg';
import misc_17 from './img/gallery/misc/greenwood-6.jpg';
import misc_18 from './img/gallery/misc/train-ride.jpg';
import misc_19 from './img/gallery/misc/welcome.jpg';
import misc_20  from './img/gallery/misc/ohairi-park-3.JPG';
import misc_21  from './img/gallery/misc/ohairi-park-4.JPG';
import misc_22  from './img/gallery/misc/ohairi-park-5.JPG';
import misc_23  from './img/gallery/misc/FatherKatsuno.jpg';
import misc_24  from './img/gallery/misc/GHSstudents46.jpg';
import misc_25  from './img/gallery/misc/nikkeiGirls.jpg';
import misc_26  from './img/gallery/misc/GreenwoodMothers.jpg';
import misc_27  from './img/gallery/misc/rcmp.jpg';
import misc_28  from './img/gallery/misc/Class1940.jpg';
import misc_29  from './img/gallery/misc/Greenwood1942-43IwasakiandYuasa.jpg';
import misc_30  from './img/gallery/misc/Greenwoodboys40s.jpg';
import misc_31  from './img/gallery/misc/GreenwoodUnitedChurchGroup9.jpg';
import misc_32  from './img/gallery/misc/HDSHSGrads.jpg';
import misc_33  from './img/gallery/misc/wedding.jpg';
import misc_34  from './img/gallery/misc/hunterKendrickBuilding.jpg';
import misc_35  from './img/gallery/misc/iceRink.jpg';
import misc_36  from './img/gallery/misc/greenwoodSchool.jpg';
import misc_37  from './img/gallery/misc/sacredHeart.JPG';
import misc_38  from './img/gallery/misc/internees_1.JPG';
import misc_39  from './img/gallery/misc/internees_2.JPG';
import misc_40  from './img/gallery/misc/arrivals_1.jpg';
import misc_41  from './img/gallery/misc/arrivals_2.jpg';
import misc_42  from './img/gallery/misc/arrivals_3.jpg';
import misc_43  from './img/gallery/misc/arrivals_4.jpg';
import misc_44  from './img/gallery/misc/arrival_5.jpg';
import misc_45  from './img/gallery/misc/arrival_6.jpg';
import misc_46  from './img/gallery/misc/arrival_7.jpg';
import misc_47  from './img/gallery/misc/arrival_8.jpg';
import misc_48  from './img/gallery/misc/arrival_9.jpg';
import misc_49  from './img/gallery/misc/arrivals_10.jpg';
import building2_2  from './img/gallery/misc/building2_2.jpg';
import building2_3  from './img/gallery/misc/building2_3.jpg';
import building2_4  from './img/gallery/misc/building2_4.jpg';
import fundraiser  from './img/gallery/misc/fundraiser.jpg';
import interneeArticle_1  from './img/gallery/misc/internee_article1.jpg';
import interneeArticle_2  from './img/gallery/misc/internee_article2.jpg';
import interneeArticle_3  from './img/gallery/misc/interneeArticle_3.jpg';
import interneeArticle_4  from './img/gallery/misc/interneeArticle_4.jpg';
import interneeArticle_5  from './img/gallery/misc/interneeArticle_5.jpg';
import buildingArticle_1  from './img/gallery/misc/building_article1.jpg';
import buildingArticle_2  from './img/gallery/misc/building_article2.jpg';
import buildingArticle_3  from './img/gallery/misc/building_article3.jpg';
import buildingArticle_4  from './img/gallery/misc/building_article4.jpg';
import buildingArticle_5  from './img/gallery/misc/building_article5.jpg';
import ohairi_6  from './img/gallery/misc/ohairi-park-6.JPG';
import internees_4  from './img/gallery/misc/internees_4.jpg';
import internees_6  from './img/gallery/misc/internees_6.jpg';
import internees_7  from './img/gallery/misc/internees_7.jpg';
import internees_8  from './img/gallery/misc/internees_8.jpg';
import internees_9  from './img/gallery/misc/internees_9.jpg';
import internees_10  from './img/gallery/misc/internees_10.jpg';
import internees_11  from './img/gallery/misc/internees_11.jpg';
import internees_12  from './img/gallery/misc/internees_12.jpg';
import internees_13  from './img/gallery/misc/internees_13.jpg';
import internees_14  from './img/gallery/misc/internees_14.jpg';
import miki  from './img/gallery/misc/miki.jpg';

import buildings_1  from './img/gallery/buildings/buildings_1.jpg';
import buildings_2  from './img/gallery/buildings/buildings_2.jpg';
import buildings_3  from './img/gallery/buildings/buildings_3.jpg';
import building4_text  from './img/gallery/buildings/building4_text.jpeg';
import building3_text  from './img/gallery/buildings/building3_text.jpeg';
import building10_text  from './img/gallery/buildings/building10_text.jpeg';
import building1_text  from './img/gallery/buildings/building1_text.jpeg';

import restoration1  from './img/gallery/restoration/restoration1.JPG';
import restoration2  from './img/gallery/restoration/restoration2.JPG';
import restoration3  from './img/gallery/restoration/restoration3.JPG';
import restoration4  from './img/gallery/restoration/restoration4.JPG';
import restoration5  from './img/gallery/restoration/restoration5.JPG';
import restoration6  from './img/gallery/restoration/restoration6.JPG';
import restoration7  from './img/gallery/restoration/restoration7.JPG';
import restoration8  from './img/gallery/restoration/restoration8.JPG';
import restoration9  from './img/gallery/restoration/restoration9.JPG';
import restoration10  from './img/gallery/restoration/restoration10.JPG';

import landscaping_1  from './img/gallery/landscaping/landscaping_1.jpg';
import landscaping_2  from './img/gallery/landscaping/landscaping_2.jpg';
import landscaping_3  from './img/gallery/landscaping/landscaping_3.jpg';
import landscaping_4  from './img/gallery/landscaping/landscaping_4.jpg';
import landscaping_5  from './img/gallery/landscaping/landscaping_5.jpg';
import landscaping_6  from './img/gallery/landscaping/landscaping_6.jpg';
import landscaping_7  from './img/gallery/landscaping/landscaping_7.jpg';


import housing1943_1  from './img/gallery/1943Housing/housing1943_1.jpeg';
import housing1943_2  from './img/gallery/1943Housing/housing1943_2.jpeg';
import housing1943_3  from './img/gallery/1943Housing/housing1943_3.jpeg';
import housing1943_4  from './img/gallery/1943Housing/housing1943_4.jpeg';
import housing1943_5  from './img/gallery/1943Housing/housing1943_5.jpeg';


import location_1  from './img/gallery/locations/location_1.jpg';
import location_2  from './img/gallery/locations/location_2.jpg';
import location_3  from './img/gallery/locations/location_3.jpg';
import location_4  from './img/gallery/locations/location_4.jpg';
import location_5  from './img/gallery/locations/location_5.jpg';
import location_6  from './img/gallery/locations/location_6.jpg';
import location_7  from './img/gallery/locations/location_7.jpg';
import location_8  from './img/gallery/locations/location_8.jpg';

import labourDay_1  from './img/gallery/labourDay/labourDay1.jpg';
import labourDay_2  from './img/gallery/labourDay/labourDay2.jpg';
import labourDay_3  from './img/gallery/labourDay/labourDay3.jpg';
import labourDay_4  from './img/gallery/labourDay/labourDay4.jpg';
import labourDay_5  from './img/gallery/labourDay/labourDay5.jpg';
import labourDay_6  from './img/gallery/labourDay/labourDay6.jpg';
import labourDay_7  from './img/gallery/labourDay/labourDay7.jpg';
import labourDay_8  from './img/gallery/labourDay/labourDay8.jpg';
import labourDay_9  from './img/gallery/labourDay/labourDay9.jpg';
import labourDay_10  from './img/gallery/labourDay/labourDay10.jpg';
import labourDay_11  from './img/gallery/labourDay/labourDay11.jpg';
import labourDay_12  from './img/gallery/labourDay/labourDay12.jpg';
import labourDay_13  from './img/gallery/labourDay/labourDay13.jpg';
import labourDay_14  from './img/gallery/labourDay/labourDay14.jpg';
import labourDay_15  from './img/gallery/labourDay/labourDay15.jpg';
import labourDay_16  from './img/gallery/labourDay/labourDay16.jpg';
import labourDay_17  from './img/gallery/labourDay/labourDay17.jpg';

import labourDay50_1  from './img/gallery/labourDay1950/labourDay50_1.jpg';
import labourDay50_2  from './img/gallery/labourDay1950/labourDay50_2.jpg';
import labourDay50_3  from './img/gallery/labourDay1950/labourDay50_3.jpg';
import labourDay50_4  from './img/gallery/labourDay1950/labourDay50_4.jpg';
import labourDay50_5  from './img/gallery/labourDay1950/labourDay50_5.jpg';
import labourDay50_6  from './img/gallery/labourDay1950/labourDay50_6.jpg';
import labourDay50_7  from './img/gallery/labourDay1950/labourDay50_7.jpg';
import labourDay50_8  from './img/gallery/labourDay1950/labourDay50_8.jpg';
import labourDay50_9  from './img/gallery/labourDay1950/labourDay50_9.jpg';
import labourDay50_10  from './img/gallery/labourDay1950/labourDay50_10.jpg';
import labourDay50_11  from './img/gallery/labourDay1950/labourDay50_11.jpg';
import labourDay50_12  from './img/gallery/labourDay1950/labourDay50_12.jpg';
import labourDay50_13  from './img/gallery/labourDay1950/labourDay50_13.jpg';

import historical1960_1  from './img/gallery/historical1960/historical1960_1.jpg';
import historical1960_2  from './img/gallery/historical1960/historical1960_2.jpg';
import historical1960_3  from './img/gallery/historical1960/historical1960_3.jpg';
import historical1960_4  from './img/gallery/historical1960/historical1960_4.jpg';
import historical1960_5  from './img/gallery/historical1960/historical1960_5.jpg';
import historical1960_6  from './img/gallery/historical1960/historical1960_6.jpg';
import historical1960_7  from './img/gallery/historical1960/historical1960_7.jpg';
import historical1960_8  from './img/gallery/historical1960/historical1960_8.jpg';
import historical1960_9  from './img/gallery/historical1960/historical1960_9.jpg';
import historical1960_10  from './img/gallery/historical1960/historical1960_10.jpg';
import historical1960_11  from './img/gallery/historical1960/historical1960_11.jpg';
import historical1960_12  from './img/gallery/historical1960/historical1960_12.jpg';

import sacredHeart_1  from './img/gallery/SacredHeart/sacredHeart_1.jpg';
import sacredHeart_2  from './img/gallery/SacredHeart/sacredHeart_2.jpg';
import sacredHeart_3  from './img/gallery/SacredHeart/sacredHeart_3.jpg';
import sacredHeart_4  from './img/gallery/SacredHeart/sacredHeart_4.jpg';
import sacredHeart_5  from './img/gallery/SacredHeart/sacredHeart_5.jpg';
import sacredHeart_6  from './img/gallery/SacredHeart/sacredHeart_6.jpg';
import sacredHeart_7  from './img/gallery/SacredHeart/sacredHeart_7.jpg';
import sacredHeart_8  from './img/gallery/SacredHeart/sacredHeart_8.jpg';
import sacredHeart_9  from './img/gallery/SacredHeart/sacredHeart_9.jpg';
import sacredHeart_10  from './img/gallery/SacredHeart/sacredHeart_10.jpg';
import sacredHeart_11  from './img/gallery/SacredHeart/sacredHeart_11.jpg';
import sacredHeart_12  from './img/gallery/SacredHeart/sacredHeart_12.jpg';
import sacredHeart_14  from './img/gallery/SacredHeart/sacredHeart_14.jpg';
import sacredHeart_15  from './img/gallery/SacredHeart/sacredHeart_15.jpg';
import sacredHeart_16  from './img/gallery/SacredHeart/sacredHeart_16.jpg';
import sacredHeart_17  from './img/gallery/SacredHeart/sacredHeart_17.jpg';
import sacredHeart_18  from './img/gallery/SacredHeart/sacredHeart_18.jpg';

import sawmill_1  from './img/gallery/sawmills/sawmill_1.jpg';
import sawmill_2  from './img/gallery/sawmills/sawmill_2.jpg';
import sawmill_3  from './img/gallery/sawmills/sawmill_3.jpg';
import sawmill_4  from './img/gallery/sawmills/sawmill_4.jpg';
import sawmill_5  from './img/gallery/sawmills/sawmill_5.jpg';
import sawmill_6  from './img/gallery/sawmills/sawmill_6.jpg';

import unitedChurch_1  from './img/gallery/unitedChurch/unitedChurch_1.jpg';
import unitedChurch_2  from './img/gallery/unitedChurch/unitedChurch_2.jpg';
import unitedChurch_3  from './img/gallery/unitedChurch/unitedChurch_3.jpg';
import unitedChurch_4  from './img/gallery/unitedChurch/unitedChurch_4.jpg';
import unitedChurch_5  from './img/gallery/unitedChurch/unitedChurch_5.jpg';
import unitedChurch_6  from './img/gallery/unitedChurch/unitedChurch_6.jpg';
import unitedChurch_7  from './img/gallery/unitedChurch/unitedChurch_7.jpg';

import cementery_1  from './img/gallery/cementery/cementery_1.jpg';
import cementery_2  from './img/gallery/cementery/cementery_2.jpg';
import cementery_3  from './img/gallery/cementery/cementery_3.jpg';
import cementery_4  from './img/gallery/cementery/cementery_4.jpg';
import cementery_5  from './img/gallery/cementery/cementery_5.jpg';
import cementery_6  from './img/gallery/cementery/cementery_6.jpg';
import cementery_7  from './img/gallery/cementery/cementery_7.jpg';
import cementery_8  from './img/gallery/cementery/cementery_8.jpg';

import opening_1  from './img/gallery/opening2025/opening_1.jpg';
import opening_2  from './img/gallery/opening2025/opening_2.jpg';
import opening_3  from './img/gallery/opening2025/opening_3.jpg';
import opening_4  from './img/gallery/opening2025/opening_4.jpg';
import opening_5  from './img/gallery/opening2025/opening_5.jpg';
import opening_6  from './img/gallery/opening2025/opening_6.jpg';
import opening_7  from './img/gallery/opening2025/opening_7.jpg';
import opening_8  from './img/gallery/opening2025/opening_8.jpg';
import opening_9  from './img/gallery/opening2025/opening_9.jpg';

import visitors_1  from './img/gallery/visitors/visitors_1.jpg';
import visitors_2  from './img/gallery/visitors/visitors_2.jpg';
import visitors_3  from './img/gallery/visitors/visitors_3.jpg';
import visitors_4  from './img/gallery/visitors/visitors_4.jpg';
import visitors_5  from './img/gallery/visitors/visitors_5.jpg';
import visitors_6  from './img/gallery/visitors/visitors_6.jpg';
import visitors_7  from './img/gallery/visitors/visitors_7.jpg';
import visitors_8  from './img/gallery/visitors/visitors_8.jpg';
import visitors_9  from './img/gallery/visitors/visitors_9.jpg';
import visitors_9a  from './img/gallery/visitors/visitors_9a.jpg';
import visitors_10  from './img/gallery/visitors/visitors_10.jpg';
import visitors_11  from './img/gallery/visitors/visitors_11.jpg';
import visitors_12  from './img/gallery/visitors/visitors_12.jpg';
import visitors_12a  from './img/gallery/visitors/visitors_12a.jpg';
import visitors_13  from './img/gallery/visitors/visitors_13.jpg';
import visitors_14  from './img/gallery/visitors/visitors_14.jpg';
import visitors_15  from './img/gallery/visitors/visitors_15.jpg';
import visitors_16  from './img/gallery/visitors/visitors_16.jpg';
import visitors_17  from './img/gallery/visitors/visitors_17.jpg';
import visitors_18  from './img/gallery/visitors/visitors_18.jpg';
import visitors_19  from './img/gallery/visitors/visitors_19.jpg';
import visitors_20  from './img/gallery/visitors/visitors_20.jpg';
import visitors_20a  from './img/gallery/visitors/visitors_20a.jpg';
import visitors_21  from './img/gallery/visitors/visitors_21.jpg';
import visitors_22  from './img/gallery/visitors/visitors_22.jpg';
import visitors_23  from './img/gallery/visitors/visitors_23.jpg';
import visitors_24  from './img/gallery/visitors/visitors_24.jpg';
import visitors_25  from './img/gallery/visitors/visitors_25.jpg';
import visitors_26  from './img/gallery/visitors/visitors_26.jpg';
import visitors_27  from './img/gallery/visitors/visitors_27.jpg';
import visitors_28  from './img/gallery/visitors/visitors_28.jpg';
import visitors_29  from './img/gallery/visitors/visitors_29.jpg';
import visitors_30  from './img/gallery/visitors/visitors_30.jpg';
import visitors_31  from './img/gallery/visitors/visitors_31.jpg';
import visitors_32  from './img/gallery/visitors/visitors_32.jpg';
import visitors_33  from './img/gallery/visitors/visitors_33.jpg';
import visitors_34  from './img/gallery/visitors/visitors_34.jpg';
import visitors_35  from './img/gallery/visitors/visitors_35.jpg';
import visitors_36  from './img/gallery/visitors/visitors_36.jpg';
import visitors_37  from './img/gallery/visitors/visitors_37.jpg';
import visitors_38  from './img/gallery/visitors/visitors_38.jpg';
import visitors_39  from './img/gallery/visitors/visitors_39.jpg';
import visitors_40  from './img/gallery/visitors/visitors_40.jpg';

import food_1  from './img/gallery/food/food_1.jpg';
import food_2  from './img/gallery/food/food_2.jpg';
import food_3  from './img/gallery/food/food_3.jpg';
import food_4  from './img/gallery/food/food_4.jpg';
import food_5  from './img/gallery/food/food_5.jpg';
import food_6  from './img/gallery/food/food_6.jpg';
import food_7  from './img/gallery/food/food_7.jpg';
import food_8  from './img/gallery/food/food_8.jpg';
import food_9  from './img/gallery/food/food_9.jpg';
import food_10  from './img/gallery/food/food_10.jpg';

import sports_1  from './img/gallery/sports/sports_1.jpg';
import sports_2  from './img/gallery/sports/sports_2.jpg';
import sports_3  from './img/gallery/sports/sports_3.jpg';
import sports_4  from './img/gallery/sports/sports_4.jpg';
import sports_5  from './img/gallery/sports/sports_5.jpg';
import sports_6  from './img/gallery/sports/sports_6.jpg';
import sports_7  from './img/gallery/sports/sports_7.jpg';
import sports_8  from './img/gallery/sports/sports_8.jpg';
import sports_9  from './img/gallery/sports/sports_9.jpg';
import sports_10  from './img/gallery/sports/sports_10.jpg';
import sports_11  from './img/gallery/sports/sports_11.jpg';
import sports_12  from './img/gallery/sports/sports_12.jpg';
import sports_13  from './img/gallery/sports/sports_13.jpg';
import sports_14  from './img/gallery/sports/sports_14.jpg';
import sports_15  from './img/gallery/sports/sports_15.jpg';
import sports_16  from './img/gallery/sports/sports_16.jpg';
import sports_17  from './img/gallery/sports/sports_17.jpg';
import sports_18  from './img/gallery/sports/sports_18.jpg';
import sports_19  from './img/gallery/sports/sports_19.jpg';
import sports_20  from './img/gallery/sports/sports_20.jpg';
import sports_21  from './img/gallery/sports/sports_21.jpg';
import sports_22  from './img/gallery/sports/sports_22.jpg';
import sports_23  from './img/gallery/sports/sports_23.jpg';
import sports_24  from './img/gallery/sports/sports_24.jpg';
import sports_25  from './img/gallery/sports/sports_25.jpg';
import sports_26  from './img/gallery/sports/sports_26.jpg';
import sports_27  from './img/gallery/sports/sports_27.jpeg';
import sports_28  from './img/gallery/sports/sports_28.jpeg';
import sports_29  from './img/gallery/sports/sports_29.jpeg';
import sports_30  from './img/gallery/sports/sports_30.jpeg';
import sports_31  from './img/gallery/sports/sports_31.jpg';
import sports_32  from './img/gallery/sports/sports_32.jpg';
import sports_33  from './img/gallery/sports/sports_33.jpeg';
import sports_34  from './img/gallery/sports/sports_34.jpeg';
import sports_35  from './img/gallery/sports/sports_35.jpeg';

import active_life_1  from './img/gallery/activeLife/active_life_1.jpg';
import active_life_2  from './img/gallery/activeLife/active_life_2.jpg';
import active_life_3  from './img/gallery/activeLife/active_life_3.jpg';
import active_life_4  from './img/gallery/activeLife/active_life_4.jpg';
import active_life_5  from './img/gallery/activeLife/active_life_5.jpg';
import active_life_6  from './img/gallery/activeLife/active_life_6.jpg';
import active_life_7  from './img/gallery/activeLife/active_life_7.jpg';
import active_life_8  from './img/gallery/activeLife/active_life_8.jpg';
import active_life_8a  from './img/gallery/activeLife/active_life_8a.jpg';
import active_life_8b  from './img/gallery/activeLife/active_life_8b.jpg';
import active_life_9  from './img/gallery/activeLife/active_life_9.jpg';
import active_life_10  from './img/gallery/activeLife/active_life_10.jpg';
import active_life_11  from './img/gallery/activeLife/active_life_11.jpg';
import active_life_12  from './img/gallery/activeLife/active_life_12.jpg';
import active_life_13  from './img/gallery/activeLife/active_life_13.jpg';
import active_life_14  from './img/gallery/activeLife/active_life_14.jpg';
import active_life_15  from './img/gallery/activeLife/active_life_15.jpg';
import active_life_16  from './img/gallery/activeLife/active_life_16.jpg';
import active_life_17  from './img/gallery/activeLife/active_life_17.jpg';
import active_life_18  from './img/gallery/activeLife/active_life_18.jpg';
import active_life_19  from './img/gallery/activeLife/active_life_19.jpg';
import active_life_20  from './img/gallery/activeLife/active_life_20.jpg';
import active_life_21  from './img/gallery/activeLife/active_life_21.jpg';
import active_life_22  from './img/gallery/activeLife/active_life_22.jpg';
import active_life_23  from './img/gallery/activeLife/active_life_23.jpg';
import active_life_24  from './img/gallery/activeLife/active_life_24.jpg';
import active_life_25  from './img/gallery/activeLife/active_life_25.jpg';

import unveiling_1  from './img/gallery/unveiling/unveiling_1.jpg';
import unveiling_2  from './img/gallery/unveiling/unveiling_2.jpg';
import unveiling_3  from './img/gallery/unveiling/unveiling_3.jpg';
import unveiling_4  from './img/gallery/unveiling/unveiling_4.jpg';
import unveiling_5  from './img/gallery/unveiling/unveiling_5.jpg';
import unveiling_6  from './img/gallery/unveiling/unveiling_6.jpg';
import unveiling_7  from './img/gallery/unveiling/unveiling_7.jpg';
import unveiling_8  from './img/gallery/unveiling/unveiling_8.jpg';
import unveiling_9  from './img/gallery/unveiling/unveiling_9.jpg';

import greenwood_1  from './img/gallery/greenwood/greenwood_1.jpg';
import greenwood_2  from './img/gallery/greenwood/greenwood_2.jpg';
import greenwood_3  from './img/gallery/greenwood/greenwood_3.jpg';
import greenwood_4  from './img/gallery/greenwood/greenwood_4.jpg';
import greenwood_5  from './img/gallery/greenwood/greenwood_5.jpg';
import greenwood_6  from './img/gallery/greenwood/greenwood_6.jpg';
import greenwood_7  from './img/gallery/greenwood/greenwood_7.jpg';
import greenwood_8  from './img/gallery/greenwood/greenwood_8.jpg';
import greenwood_9  from './img/gallery/greenwood/greenwood_9.jpg';

import farewell_1  from './img/gallery/farewell/farewell_1.jpg';
import farewell_2  from './img/gallery/farewell/farewell_2.jpg';
import farewell_3  from './img/gallery/farewell/farewell_3.jpg';
import farewell_4  from './img/gallery/farewell/farewell_4.jpg';
import farewell_5  from './img/gallery/farewell/farewell_5.jpg';
import farewell_6  from './img/gallery/farewell/farewell_6.jpg';
import farewell_7  from './img/gallery/farewell/farewell_7.jpg';
import farewell_8  from './img/gallery/farewell/farewell_8.jpg';

import internment1946_1  from './img/gallery/internment1946/internment1946_1.jpg';

import donors_1  from './img/gallery/donors/donors_1.jpeg';
import donors_2  from './img/gallery/donors/donors_2.jpeg';
import donors_3  from './img/gallery/donors/donors_3.jpeg';
import donors_4  from './img/gallery/donors/donors_4.jpeg';
import donors_5  from './img/gallery/donors/donors_5.jpeg';
import donors_6  from './img/gallery/donors/donors_6.jpeg';
import donors_6a  from './img/gallery/donors/donors_6a.jpeg';
import donors_6b  from './img/gallery/donors/donors_6b.jpeg';
import donors_7  from './img/gallery/donors/donors_7.jpeg';
import donors_8  from './img/gallery/donors/donors_8.jpeg';
import donors_9  from './img/gallery/donors/donors_9.jpeg';
import donors_10  from './img/gallery/donors/donors_10.jpeg';
import donors_11  from './img/gallery/donors/donors_11.jpeg';
import donors_12  from './img/gallery/donors/donors_12.jpeg';
import donors_13  from './img/gallery/donors/donors_13.jpeg';
import donors_14  from './img/gallery/donors/donors_14.jpeg';
import donors_15  from './img/gallery/donors/donors_15.jpeg';
import donors_16  from './img/gallery/donors/donors_16.jpeg';
import donors_17  from './img/gallery/donors/donors_17.jpeg';
import donors_18  from './img/gallery/donors/donors_18.jpeg';
import donors_19  from './img/gallery/donors/donors_19.jpeg';
import donors_20  from './img/gallery/donors/donors_20.jpeg';
import donors_21  from './img/gallery/donors/donors_21.jpeg';
import donors_22  from './img/gallery/donors/donors_22.jpeg';
import donors_23  from './img/gallery/donors/donors_23.jpeg';
import donors_24  from './img/gallery/donors/donors_24.jpeg';
import donors_25  from './img/gallery/donors/donors_25.jpeg';
import donors_26  from './img/gallery/donors/donors_26.jpeg';
import donors_27  from './img/gallery/donors/donors_27.jpeg';
import donors_28  from './img/gallery/donors/donors_28.jpeg';
import donors_29  from './img/gallery/donors/donors_29.jpeg';
import donors_30  from './img/gallery/donors/donors_30.jpeg';
import donors_31  from './img/gallery/donors/donors_31.jpeg';
import donors_32  from './img/gallery/donors/donors_32.jpeg';
import donors_33  from './img/gallery/donors/donors_33.jpeg';
import donors_34  from './img/gallery/donors/donors_34.jpeg';
import donors_35  from './img/gallery/donors/donors_35.jpeg';
import donors_36  from './img/gallery/donors/donors_36.jpeg';
import donors_37  from './img/gallery/donors/donors_37.jpeg';
import donors_38  from './img/gallery/donors/donors_38.jpeg';
import donors_39  from './img/gallery/donors/donors_39.jpeg';
import donors_40  from './img/gallery/donors/donors_40.jpeg';
import donors_41  from './img/gallery/donors/donors_41.jpeg';
import donors_a1  from './img/gallery/donors/donors_a1.jpeg';
import donors_a2  from './img/gallery/donors/donors_a2.jpeg';
import donors_a3  from './img/gallery/donors/donors_a3.jpeg';
import donors_a4  from './img/gallery/donors/donors_a4.jpeg';
import donors_a5  from './img/gallery/donors/donors_a5.jpeg';

import donors_b1  from './img/gallery/donors/donors_b1.jpg';
import donors_b2  from './img/gallery/donors/donors_b2.jpg';
import donors_b3  from './img/gallery/donors/donors_b3.jpg';
import donors_b4  from './img/gallery/donors/donors_b4.jpg';
import donors_b5  from './img/gallery/donors/donors_b5.jpg';
import donors_b6  from './img/gallery/donors/donors_b6.jpg';
import donors_b7  from './img/gallery/donors/donors_b7.jpg';
import donors_b8  from './img/gallery/donors/donors_b8.jpg';
import donors_b9  from './img/gallery/donors/donors_b9.jpg';
import donors_b10 from './img/gallery/donors/donors_b10.jpg';
import donors_b11 from './img/gallery/donors/donors_b11.jpg';
import donors_b12 from './img/gallery/donors/donors_b12.jpg';
import donors_b13 from './img/gallery/donors/donors_b13.jpg';
import donors_b14 from './img/gallery/donors/donors_b14.jpg';
import donors_b15 from './img/gallery/donors/donors_b15.jpg';
import donors_b16 from './img/gallery/donors/donors_b16.jpg';
import donors_b17 from './img/gallery/donors/donors_b17.jpg';
import donors_b18 from './img/gallery/donors/donors_b18.jpg';
import donors_b19 from './img/gallery/donors/donors_b19.jpg';
import donors_b20 from './img/gallery/donors/donors_b20.jpg';

import snowFalling_1  from './img/gallery/snowFalling/snowFalling_1.jpeg';
import snowFalling_2  from './img/gallery/snowFalling/snowFalling_2.jpeg';
import snowFalling_3  from './img/gallery/snowFalling/snowFalling_3.jpeg';
import snowFalling_4  from './img/gallery/snowFalling/snowFalling_4.jpeg';
import snowFalling_5  from './img/gallery/snowFalling/snowFalling_5.jpeg';
import snowFalling_6  from './img/gallery/snowFalling/snowFalling_6.jpeg';
import snowFalling_7  from './img/gallery/snowFalling/snowFalling_7.jpeg';
import snowFalling_8  from './img/gallery/snowFalling/snowFalling_8.jpeg';
import snowFalling_9  from './img/gallery/snowFalling/snowFalling_9.jpeg';
import snowFalling_10  from './img/gallery/snowFalling/snowFalling_10.jpeg';
import snowFalling_11  from './img/gallery/snowFalling/snowFalling_11.jpeg';
import snowFalling_12  from './img/gallery/snowFalling/snowFalling_12.jpeg';
import snowFalling_13  from './img/gallery/snowFalling/snowFalling_13.jpeg';
import snowFalling_14  from './img/gallery/snowFalling/snowFalling_14.jpeg';
import snowFalling_15  from './img/gallery/snowFalling/snowFalling_15.jpeg';
import snowFalling_16  from './img/gallery/snowFalling/snowFalling_16.jpeg';
import snowFalling_17  from './img/gallery/snowFalling/snowFalling_17.jpeg';
import snowFalling_18  from './img/gallery/snowFalling/snowFalling_18.jpeg';
import snowFalling_19  from './img/gallery/snowFalling/snowFalling_19.jpeg';
import snowFalling_20  from './img/gallery/snowFalling/snowFalling_20.jpeg';
import snowFalling_21  from './img/gallery/snowFalling/snowFalling_21.jpeg';
import snowFalling_22  from './img/gallery/snowFalling/snowFalling_22.jpeg';

import reunion_1  from './img/gallery/reunion/reunion_1.jpeg';
import reunion_2  from './img/gallery/reunion/reunion_2.jpeg';
import reunion_3  from './img/gallery/reunion/reunion_3.jpeg';
import reunion_4  from './img/gallery/reunion/reunion_4.jpeg';
import reunion_5  from './img/gallery/reunion/reunion_5.jpeg';
import reunion_6  from './img/gallery/reunion/reunion_6.jpeg';
import reunion_7  from './img/gallery/reunion/reunion_7.jpeg';
import reunion_8  from './img/gallery/reunion/reunion_8.jpeg';
import reunion_9  from './img/gallery/reunion/reunion_9.jpeg';
import reunion_10  from './img/gallery/reunion/reunion_10.jpeg';
import reunion_11  from './img/gallery/reunion/reunion_11.jpeg';
import reunion_12  from './img/gallery/reunion/reunion_12.jpeg';
import reunion_13  from './img/gallery/reunion/reunion_13.jpeg';
import reunion_14  from './img/gallery/reunion/reunion_14.jpeg';
import reunion_15  from './img/gallery/reunion/reunion_15.jpeg';

import kozo_1  from './img/gallery/kozo/kozo_1.jpg';
import kozo_2  from './img/gallery/kozo/kozo_2.jpg';
import kozo_3  from './img/gallery/kozo/kozo_3.jpg';
import kozo_4  from './img/gallery/kozo/kozo_4.jpg';
import kozo_5  from './img/gallery/kozo/kozo_5.jpg';
import kozo_6  from './img/gallery/kozo/kozo_6.jpg';
import kozo_7  from './img/gallery/kozo/kozo_7.jpg';
import kozo_8  from './img/gallery/kozo/kozo_8.jpg';
import kozo_9  from './img/gallery/kozo/kozo_9.jpg';
import kozo_10  from './img/gallery/kozo/kozo_10.jpg';
import kozo_11  from './img/gallery/kozo/kozo_11.jpg';

import museum_1  from './img/gallery/museum/museum_1.jpeg';
import museum_2  from './img/gallery/museum/museum_2.jpeg';
import museum_3  from './img/gallery/museum/museum_3.jpeg';
import museum_4  from './img/gallery/museum/museum_4.jpeg';
import museum_5  from './img/gallery/museum/museum_5.jpeg';
import museum_6  from './img/gallery/museum/museum_6.jpeg';
import museum_7  from './img/gallery/museum/museum_7.jpeg';
import museum_8  from './img/gallery/museum/museum_8.jpeg';
import museum_9  from './img/gallery/museum/museum_9.jpeg';
import museum_10  from './img/gallery/museum/museum_10.jpeg';
import museum_11  from './img/gallery/museum/museum_11.jpeg';
import museum_12  from './img/gallery/museum/museum_12.jpeg';
import museum_13  from './img/gallery/museum/museum_13.jpeg';
import museum_14  from './img/gallery/museum/museum_14.jpeg';
import museum_15  from './img/gallery/museum/museum_15.jpeg';
import museum_16  from './img/gallery/museum/museum_16.jpeg';
import museum_17  from './img/gallery/museum/museum_17.jpeg';
import museum_18  from './img/gallery/museum/museum_18.jpeg';
import museum_19  from './img/gallery/museum/museum_19.jpeg';
import museum_20  from './img/gallery/museum/museum_20.jpeg';
import museum_21  from './img/gallery/museum/museum_21.jpeg';
import museum_22  from './img/gallery/museum/museum_22.jpeg';
import museum_23  from './img/gallery/museum/museum_23.jpeg';
import museum_24  from './img/gallery/museum/museum_24.jpeg';
import museum_25  from './img/gallery/museum/museum_25.jpeg';
import museum_26  from './img/gallery/museum/museum_26.jpeg';

import kariya_1  from './img/gallery/kariya/kariya_1.jpeg';
import kariya_2  from './img/gallery/kariya/kariya_2.jpeg';
import kariya_3  from './img/gallery/kariya/kariya_3.jpeg';
import kariya_4  from './img/gallery/kariya/kariya_4.jpeg';
import kariya_5  from './img/gallery/kariya/kariya_5.jpeg';
import kariya_6  from './img/gallery/kariya/kariya_6.jpeg';
import kariya_7  from './img/gallery/kariya/kariya_7.jpeg';
import kariya_8  from './img/gallery/kariya/kariya_8.jpeg';
import kariya_9  from './img/gallery/kariya/kariya_9.jpeg';
import kariya_10  from './img/gallery/kariya/kariya_10.jpeg';

import ohairi_7  from './img/gallery/misc/ohairi-park-7.jpeg';
import ohairi_8  from './img/gallery/misc/ohairi-park-8.jpeg';
import ohairi_9  from './img/gallery/misc/ohairi-park-9.jpeg';
import ohairi_10  from './img/gallery/misc/ohairi-park-10.jpg';

import sept2026_2  from './img/gallery/gallerySept2026/sept2026_2.jpg';
import sept2026_3  from './img/gallery/gallerySept2026/sept2026_3.jpg';
import sept2026_4  from './img/gallery/gallerySept2026/sept2026_4.jpg';
import sept2026_5  from './img/gallery/gallerySept2026/sept2026_5.jpg';
import sept2026_1a  from './img/gallery/gallerySept2026/sept2026_1.jpg';

import recentDonors_1  from './img/gallery/recentDonors/recentDonor_1.jpg';
import recentDonors_2  from './img/gallery/recentDonors/recentDonor_2.jpg';
import recentDonors_3  from './img/gallery/recentDonors/recentDonor_3.jpg';



interface GalleryImage {
  src: string;
  alt: string;
  caption?: React.ReactNode;
}


const SEPT2026_IMAGES: GalleryImage[] = [
  { src: sept2026_2,  alt: 'Nikkei Legacy Park in Autumn.  Photos by Ciel Sanders.',
    
    caption: <>Nikkei Legacy Park in Autumn.<br /><br />Photos by Ciel Sanders.</>,   },
  { src: sept2026_3,  alt: 'Nikkei Legacy Park in Autumn.  Photos by Ciel Sanders.',
    
    caption: <>Nikkei Legacy Park in Autumn.<br /><br />Photos by Ciel Sanders.</>,   },
  { src: sept2026_4,  alt: 'Nikkei Legacy Park in Autumn.  Photos by Ciel Sanders.',
    
    caption: <>Nikkei Legacy Park in Autumn.<br /><br />Photos by Ciel Sanders.</>,   },
  { src: sept2026_5,  alt: 'Nikkei Legacy Park in Autumn.  Photos by Ciel Sanders.',
    
    caption: <>Nikkei Legacy Park in Autumn.<br /><br />Photos by Ciel Sanders.</>,   },
  { src: sept2026_1a,  alt: 'Nikkei Legacy Park in Autumn.  Photos by Chuck Tasaka.',  },
  ];

const JULY2026_IMAGES: GalleryImage[] = [
  { src: july2026_1,  alt: 'Nikkei Legacy Park, July 2026, photo taken by Chuck Tasaka',
    
    caption: <>Beautiful Japanese irises bloom in July.  They add needed colour in the summer.</>,   },
  { src: july2026_2,  alt: 'Nikkei Legacy Park, July 2026, photo taken by Chuck Tasaka',
    
    caption: <>Beautiful Japanese irises bloom in July.  They add needed colour in the summer.</>,   },
  { src: july2026_3,  alt: 'Nikkei Legacy Park, July 2026, photo taken by Chuck Tasaka',
    
    caption: <>Beautiful Japanese irises bloom in July.  They add needed colour in the summer.</>,   },
  { src: july2026_4,  alt: 'Nikkei Legacy Park, July 2026, photo taken by Chuck Tasaka',
    
    caption: <>Beautiful Japanese irises bloom in July.  They add needed colour in the summer.</>,   },
  { src: july2026_5,  alt: 'Nikkei Legacy Park, July 2026, photo taken by Chuck Tasaka',
    
    caption: <>Beautiful Japanese irises bloom in July.  They add needed colour in the summer.</>,   },
  { src: july2026_6,  alt: 'Nikkei Legacy Park, July 2026, photo taken by Chuck Tasaka',
    
    caption: <>The ground cover is showing its beauty and colour to enhance the garden.</>,   },
  { src: july2026_7,  alt: 'Nikkei Legacy Park, July 2026, photo taken by Chuck Tasaka',
    
    caption: <>The ground cover is showing its beauty and colour to enhance the garden.</>,   },
  { src: aug2026_1,  alt: 'Nikkei Legacy Park, August 2026, photo taken by Chuck Tasaka',},
    
];


const MAY_IMAGES: GalleryImage[] = [
  { src: img1,  alt: 'Nikkei Legacy Park – May 2026, Photo 1'  },
  { src: img2,  alt: 'Nikkei Legacy Park – May 2026, Photo 2'  },
  { src: img3,  alt: 'Nikkei Legacy Park – May 2026, Photo 3'  },
  { src: img4,  alt: 'Nikkei Legacy Park – May 2026, Photo 4'  },
  { src: img5,  alt: 'Nikkei Legacy Park – May 2026, Photo 5'  },
  { src: img6,  alt: 'Nikkei Legacy Park – May 2026, Photo 6'  },
  { src: img7,  alt: 'Nikkei Legacy Park – May 2026, Photo 7'  },
  { src: img8,  alt: 'Nikkei Legacy Park – May 2026, Photo 8'  },
  { src: img9,  alt: 'Nikkei Legacy Park – May 2026, Photo 9'  },
  { src: img10, alt: 'Nikkei Legacy Park – May 2026, Photo 10' },
  { src: img11, alt: 'Nikkei Legacy Park – May 2026, Photo 11' },
  { src: img12, alt: 'Nikkei Legacy Park – May 2026, Photo 12' },
];

const JUNE_IMAGES: GalleryImage[] = [
  { src: spring2026_1,  alt: 'Springtime June 2026 (Photo taken by Chuck Tasaka), Photo 1'  },
  { src: spring2026_2,  alt: 'Springtime June 2026 (Photo taken by Chuck Tasaka), Photo 2'  },
  { src: spring2026_3,  alt: 'Springtime June 2026 (Photo taken by Chuck Tasaka), Photo 3'  },
  { src: spring2026_4,  alt: 'Springtime June 2026 (Photo taken by Chuck Tasaka), Photo 4'  },
  { src: spring2026_5,  alt: 'Springtime June 2026 (Photo taken by Chuck Tasaka), Photo 5'  },
  { src: spring2026_6,  alt: 'Springtime June 2026 (Photo taken by Chuck Tasaka), Photo 6'  },
  { src: spring2026_7,  alt: 'Springtime June 2026 (Photo taken by Chuck Tasaka), Photo 7'  },
  { src: spring2026_8,  alt: 'Springtime June 2026 (Photo taken by Chuck Tasaka), Photo 8'  },
  { src: spring2026_9,  alt: 'Springtime June 2026 (Photo taken by Chuck Tasaka), Photo 9'  },
  { src: spring2026_10, alt: 'Springtime June 2026 (Photo taken by Chuck Tasaka), Photo 10' },
  { src: spring2026_11, alt: 'Springtime June 2026 (Photo taken by Chuck Tasaka), Photo 11' },
  { src: spring2026_12, alt: 'Springtime June 2026 (Photo taken by Chuck Tasaka), Photo 12' },
  { src: spring2026_13, alt: 'Springtime June 2026 (Photo taken by Chuck Tasaka), Photo 13' },
  { src: spring2026_14, alt: 'Springtime June 2026 (Photo taken by Chuck Tasaka), Photo 14' },
  { src: spring2026_15, alt: 'Springtime June 2026 (Photo taken by Chuck Tasaka), Photo 15' },
  { src: spring2026_16, alt: 'Springtime June 2026 (Photo taken by Chuck Tasaka), Photo 16' },
];

const NIKKEIPARK_IMAGES: GalleryImage[] = [
  
  { src: nikkeiPark_1, alt: 'Nikkei Legacy Park' },
  { src: nikkeiPark_6, alt: 'Nikkei Legacy Park' },
  { src: nikkeiPark_5a, alt: 'Nikkei Legacy Park' },
  { src: nikkeiPark_2, alt: 'Nikkei Legacy Park' },
  { src: nikkeiPark_3, alt: 'Nikkei Legacy Park' },
  { src: nikkeiPark_4, alt: 'Nikkei Legacy Park' },
  { src: nikkeiPark_8, alt: 'Bench Nikkei Legacy Park' ,
    
    caption: <>This bench gives thanks to the people who made Greenwood internment site more integrated and less restriction.</>, },
  { src: nikkeiPark_9, alt: 'Bench Nikkei Legacy Park' ,
    
    caption: <>This bench gives thanks to the people who made Greenwood internment site more integrated and less restriction.</>, },
  { src: nikkeiPark_7, alt: 'Rock Garden in Nikkei Legacy Park' ,
    
    caption: <>This rock garden was made to symbolize the revival of Greenwood.  Stone in front is Deadwood.  Behind is Phoenix. Next to Greenwood is Anaconda.  Closest stone is Boundary Falls.  Farthest north is Eholt.  All the outlying places became more or less ghost towns.  Greenwood survived and revived.</>, },
  { src: nikkeiPark_10, 
    alt: 'Bench Nikkei Legacy Park' ,},
  { src: nikkeiPark_11, 
    alt: 'Bench Nikkei Legacy Park' , },
  { src: nikkeiPark_12, 
    alt: 'City of Greenwood added this tribute. ' ,
    caption: <>City of Greenwood added this tribute. </>, },
];


const PANEL_IMAGES: GalleryImage[] = [
  { src: panel2026_5, alt: 'Panels June 2026, Photo 5' },
  { src: panel2026_1, alt: 'Panels June 2026, Photo 1',
    
    caption: <>Over 50% of the businesses were owned or operated by Japanese Canadians during the war and postwar.  Notice Mr. K. Morita sold kamaboko, yokan and oboro.  Mayor McArthur Sr. and council provided business licence.</>,
   },
  { src: panel2026_13, alt: 'Panels June 2026, Photo 1',
    
    caption: <>Prewar, Koichi Nakagawa bought the dry cleaning business from the Kurisu family.  In 1942, Japanese Canadians were forced to vacate beyond the 100-mile radius.  Mr. Nakagawa asked the Franciscan Sisters if he could leave the pressing machine in the basement of the convent.  This machine may be the only large item the government couldn’t confiscate.</>,
   },
  { src: panel2026_2, alt: 'Panels June 2026, Photo 2' },
  { src: panel2026_3, alt: 'Panels June 2026, Photo 3' },
  { src: panel2026_9, alt: 'Panels June 2026, Photo 9' },
  { src: panel2026_4, alt: 'Panels June 2026, Photo 4' },
  { src: panel2026_6, alt: 'Panels June 2026, Photo 6' },
  { src: panel2026_8, alt: 'Panels June 2026, Photo 8',
    caption: <>Sakura Blossom was done by Cornel.</>, },
  { src: panel2026_11, alt: 'Panels June 2026, Photo 11' },
  { src: panel2026_10, alt: 'Mr. Stolen’s class',
    
    caption: <>Mr. Stolen’s class folded a 1000 cranes to help commemorate the 80th Anniversary of the Japanese Canadian Internment in 2022.</>,
   },
  { src: panel2026_7, alt: 'Panels June 2026, Photo 7',
    
    caption: <>Map of the Internment buildings by Route 3 Print Studio.</>,
   },
  // { src: panel2026_12, alt: 'Panels June 2026, Photo 12' },
];


const TRIBUTE_IMAGES: GalleryImage[] = [
  { src: tribute_1, alt: 'Tribute Image 1' },
  { src: tribute_2, alt: 'Tribute Image 2' },
  { src: tribute_3, alt: 'Tribute Image 3' },
  { src: tribute_4, alt: 'Tribute Image 4' },
  { src: tribute_5, alt: 'Tribute Image 5' },
  { src: tribute_6, alt: 'Tribute Image 6' },
  { src: tribute_7, alt: 'Tribute Image 7' },
  { src: panel2026_12, alt: 'Panels June 2026, Photo 12' },
  { src: tribute_8, alt: 'Tribute Image 8' },
  // { src: tribute_9, alt: 'Tribute Image 9' },
  // { src: tribute_10, alt: 'Tribute Image 10' },
  // { src: tribute_11, alt: 'Tribute Image 11' },
  // { src: tribute_12, alt: 'Tribute Image 12' },
  // { src: tribute_13, alt: 'Tribute Image 13' },
  { src: tribute_9a, alt: 'Tribute Image 9' },
  { src: tribute_10a, alt: 'Tribute Image 10' },
  { src: tribute_11a, alt: 'Tribute Image 11' },
  { src: tribute_12a, alt: 'Tribute Image 12' },
  { src: tribute_13a, alt: 'Tribute Image 13' },
];


const TRIBUTE2_IMAGES: GalleryImage[] = [
  { src: tribute_14, alt: 'Tribute Image 14' },
  { src: tribute_15, alt: 'Tribute Image 15' },
  { src: tribute_16, alt: 'Tribute Image 16' },
];

const DONORS_IMAGES: GalleryImage[] = [
  { src: donors_6a, 
    alt: 'snow lantern',
    caption: <>Dr. Soichi Isomura and Frances Imai family donated the snow lantern.  This will go beside the lantern donor Isomura/Imai.</>, },
  { src: donors_6b, 
    alt: 'snow lantern',
    caption: <>This lantern and Tsuru were donated by Stephen and Dianne Tasaka Family.</>, },
  { src: donors_b1,  alt: 'snow lantern',},
  { src: donors_b2,  alt: 'snow lantern',},
  { src: donors_b3,  alt: 'snow lantern',},
  { src: donors_b4,  alt: 'snow lantern',},
  { src: donors_b5,  alt: 'snow lantern',},
  { src: donors_b6,  alt: 'snow lantern',},
  { src: donors_b7,  alt: 'snow lantern',},
  { src: donors_b8,  alt: 'snow lantern',},
  { src: donors_b9,  alt: 'snow lantern',},
  { src: donors_b10, alt: 'snow lantern',},
];


const DONORS2_IMAGES: GalleryImage[] = [
  { src: donors_b11, alt: 'snow lantern',},
  { src: donors_b12, alt: 'snow lantern',},
  { src: donors_b13, alt: 'snow lantern',},
  { src: donors_b14, alt: 'snow lantern',},
  { src: donors_b15, alt: 'snow lantern',},
  { src: donors_b16, alt: 'snow lantern',},
  { src: donors_b17, alt: 'snow lantern',},
  { src: donors_b18, alt: 'snow lantern',},
  { src: donors_b19, alt: 'snow lantern',},
  { src: donors_b20, alt: 'snow lantern',},
];


const DONORS3_IMAGES: GalleryImage[] = [
  { src: recentDonors_1, alt: 'Recent Donor 2026',},
  { src: recentDonors_2, alt: 'Recent Donor 2026',},
  { src: recentDonors_3, alt: 'Recent Donor 2026',},
];


const OPENING_IMAGES: GalleryImage[] = [
  {
    src: opening_1,
    alt: 'Opening Image 1',
    caption: <>Nikkei Memorial Garden was completed by joint Kunon and Japonica Landscaping Company with the grant from JCLS.  In kind service by City of Greenwood Public Works.
    <br /><br />
    Photos Courtesy of Peter Kalasz Photography</>,
  },
  {
    src: opening_2,
    alt: 'Opening Image 2',
    caption: <>Entertainment was provided by Southern Wave Music and Dance Society from Vancouver.
    <br /><br />
    Photos Courtesy of Peter Kalasz Photography</>,
  },
  {
    src: opening_3,
    alt: 'Opening Image 3',
    caption: <>Chuck Tasaka thanking JCLS, City of Greenwood, Landscaping crew  and Greenwood Museum.
    <br /><br />
    Photos Courtesy of Peter Kalasz Photography</>,
  },
  {
    src: opening_4,
    alt: 'Opening Image 4',
    caption: <>Welcome dance Okinawa style.
    <br /><br />
    Photos Courtesy of Peter Kalasz Photography</>,
  },
  {
    src: restoration8,
    alt: 'Restoration Image 8',
    caption: <>Grand Opening of Nikkei Memorial Garden July 20th, 2025.  Many thanks to JCLS, City of Greenwood Public Works and Greenwood Museum for your unbelievable support.
    <br /> <br />
    Mayor John Bolt, Linda Kawamoto-Reid, JCLS CEO Susanne Tabata,  Clare Folvik, Kumpei Wakino.  Holding the ribbons are Laura Yamaguchi and Rachel Yamaguchi.</>,
  },
  {
    src: opening_6,
    alt: 'Family members attending the grand opening.',
    caption: <>Family members attending the 2025 grand opening of the memorial garden.</>,
  },
  {
    src: opening_7,
    alt: 'Family members attending the grand opening.',
    caption: <>Nieces friends Derek Imai, Anthony Yamamura and Wayne Durban with Jodi and Maureen.</>,
  },
  {
    src: opening_8,
    alt: 'Family members attending the grand opening.',
    caption: <>Nieces Kathleen, Jodi, Patti, Cindy and Maureen.</>,
  },
  {
    src: opening_9,
    alt: 'Yamaguchi-Greaves Family',
    caption: <>Yamaguchi-Greaves Family.  Laura and Rachel Yamaguchi in their colourful yukata were the ribbon holders.</>,
  },
  {
    src: opening_5,
    alt: 'Opening Image 5',
    caption: <>As is the Japanese custom is when you start a project, you add one eye.  When the project is completed, you colour in the other eye to signify a successful result.</>,
  },
];


const UNVEILING_IMAGES: GalleryImage[] = [
  {
    src: unveiling_3,
    alt: 'Japanese Canadian Signage Unveiling: 2018',
    caption: <>News clip from West Kootenay Advertiser announcing the 2018 Signage unveiling at Nikkei Legacy Park.</>,
  },
  {
    src: unveiling_1,
    alt: 'Japanese Canadian Signage Unveiling: 2018',
    caption: <>The Signage by Japanese Canadian Legacy Committee tells the history of the internment in Greenwood, Grand Forks, Christina Lake and Midway.<br /><br />
    Photo Courtesy of Lori Sameshima</>,
  },
  {
    src: unveiling_6,
    alt: 'Japanese Canadian Signage Unveiling: 2018',
    caption: <>The Signage by Japanese Canadian Legacy Committee tells the history of the internment in Greenwood, Grand Forks, Christina Lake and Midway.<br /><br />Photo Courtesy of Lori Sameshima</>,
  },
  {
    src: unveiling_2,
    alt: 'Japanese Canadian Signage Unveiling: 2018',
    caption: <>Yamabiko Taiko of Kelowna opened the ceremony.</>,
  },
  {
    src: unveiling_4,
    alt: 'Japanese Canadian Signage Unveiling: 2018',
    caption: <>MLA Katrine Conroy was our special guest.</>,
  },
  // {
  //   src: unveiling_5,
  //   alt: 'Japanese Canadian Signage Unveiling: 2018',
  //   caption: <>Caption added soon</>,
  //   },
    {
      src: unveiling_7,
      alt: 'Japanese Canadian Signage Unveiling: 2018',
      caption: <>The three JC pioneers of Greenwood unveiled the Signage.  Irene Terada, Nancy Yamamura and Yoshiko Uyeyama.</>,
    },
    {
      src: unveiling_8,
      alt: 'Japanese Canadian Signage Unveiling: 2018',
      caption: <>Mayor Ed Smith, MLA Katrine Conroy, Irene Terada, Nancy Yamamura, Yoshiko Uyeyama, Everett Baker, Laura Saimoto, Ryan Ellan, Howard Shimokura, Sherri Kajiwara.  In front David Iwaasa.</>,
    },
    {
      src: unveiling_9,
      alt: 'Japanese Canadian Signage Unveiling: 2018',
      caption: <>Guests joining past and present local Japanese Canadians.</>,
    }
];


const VISITORS_IMAGES: GalleryImage[] = [
  {
    src: visitors_12a,
    alt: 'Ron and Beth Koyanagi',
    caption: <>Ron and Beth Koyanagi were one of the early visitors to Nikkei Legacy Park</>,
  },
  {
    src: visitors_1,
    alt: 'Duke of Edinburgh Commonwealth Study Conference group',
    caption: <>A Duke of Edinburgh Commonwealth Study Conference group visited Greenwood a few years ago.  Nikkei Legacy Park was not in their itinerary and I mentioned the park in passing.  It was a pleasant surprise for this group and they were amazed to learn about the Japanese Canadian history in Greenwood.  Members were from many Commonwealth countries.
    <br /><br />
    Photos Courtesy of Amy Fleming, Canada</>,
  },
  {
    src: visitors_2,
    alt: 'Duke of Edinburgh Commonwealth Study Conference group',
    caption: <>CSC members enjoyed learning about the Greenwood’s JC history
    <br /><br />
    Photos Courtesy of Amy Fleming, Canada</>,
  },
  {
    src: visitors_3,
    alt: 'Point Grey Secondary',
    caption: <>Teacher Mori Hamilton (Nakanishi) brought his Point Grey Secondary’s special group on a tour of the Japanese Canadian internment camps.  Greenwood was one of the stops since his mother Hisami Nakanishi was interned in Greenwood. 
    <br /><br />
    Photos Courtesy of Mr. Hamilton</>,
  },
  {
    src: visitors_4,
    alt: 'Bus tour group',
    caption: <>Every year since the 80’s, the Nikkei Place JC internment camp bus tour stops in Greenwood on their second day of the trip.  This is one of the tours. I believe this bus group had researchers from Australia, Japan, Brazil and U.S.A. 
    <br /><br />
    Photos Courtesy of Nikkei Place coordinator</>,
  },
  {
    src: visitors_5,
    alt: 'Attorney General Nikki Sharma',
    caption: <>Attorney General Nikki Sharma came to thank the Japanese Canadians for their resilience and perseverance. Some of the remaining JCs who made Greenwood their home postwar.
    <br /><br />
    February 2, 2024</>,
  },
  {
    src: visitors_7,
    alt: 'Attorney General Nikki Sharma',
    caption: <>Chuck Tasaka giving the history of how Greenwood became the first internment site.
    <br /><br />
    February 2, 2024</>,
  },
  {
    src: visitors_6,
    alt: 'Attorney General Nikki Sharma',
    caption: <>Attorney General Nikki Sharma enjoyed high tea at Greenwood Museum listening to shared stories by the local elders.
    <br /><br />
    February 2, 2024</>,
  },
  {
    src: visitors_8,
    alt: 'Mana and Manami Saito-Calvo',
    caption: <>Nikkei Legacy Park gets frequent visitors to learn about the Greenwood internment history. Mana and Manami Saito-Calvo standing in front of the pavilion.</>,
  },
  {
    src: visitors_9,
    alt: 'Researchers from Japan and U.S.',
    caption: <>We had researchers from Japan and U.S. visiting Greenwood.  Left to right:  front row Susan Tasaka, Karli Messer-Tasaka, Masumi Izumi of Doshisha University.  Back Chuck Tasaka, Takae Mio of Canada Museum in Mio, Japan, Kaz Tasaka, Sachiko Kawakami of Kyoto University of Foreign Studies, Norifumi Kawahara of Ritsumeikan University and Dr. Ian Baird of University of Wisconsin-Madison.</>,
  },
  {
    src: visitors_9a,
    alt: 'Nikei Food',
    caption: <>Nikkei Food</>,
  },
  {
    src: visitors_10,
    alt: 'Nikkei internment bus tour',
    caption: <>Nikkei Internment Bus Tour:<br />Stephanie Kawamoto with Chuck and Dr. Sachiko Kawakami.</>,
  },
  {
    src: visitors_11,
    alt: 'Nikkei internment bus tour',
    caption: <>Nikkei Internment Bus Tour:<br />Stephanie Kawamoto with Chuck and Janis Bridger, co-author of ‘Obaasan’s Boots’.</>,
  },
  {
    src: visitors_12,
    alt: 'Lara Okihiro',
    caption: <>Lara Okihiro, co-author of ‘Obaasan’s Boots’ with cousin Janis Bridger with her daughters Imogene and Kira.</>,
  },

];


const VISITORS2_IMAGES: GalleryImage[] = [
  {
    src: visitors_13,
    alt: 'Lynn Enomoto',
    caption: <>Lynn Enomoto chatting with Nikkei Legacy Park caretaker</>,
  },
  {
    src: visitors_14,
    alt: 'Randy Enomoto and his dogs enjoy visiting Greenwood',
    caption: <>Randy Enomoto and his dogs enjoy visiting Greenwood</>,
  },
  {
    src: visitors_15,
    alt: 'Former Greenwood internee Mary Miki-Nomura at the Greenwood Museum',
    caption: <>Former Greenwood internee Mary Miki-Nomura at the Greenwood Museum</>,
  },
  {
    src: visitors_16,
    alt: 'Mary and brother Joe Miki returning to Greenwood in 2025',
    caption: <>Mary and brother Joe Miki returning to Greenwood in 2025</>,
  },
  {
    src: visitors_17,
    alt: 'Lara Okihiro ',
    caption: <>Lara Okihiro brought her family to Greenwood since her relatives were in Greenwood, the Okinobu and Hisaoka family.  Husband Mario with daughters Imogene and Kira.</>,
  },
  {
    src: visitors_18,
    alt: 'Kenzie McGruer',
    caption: <>Kenzie McGruer, granddaughter of Ichio Miki paid a visit and toured the places of her grandfather.  She made a spiritual connection with her family in Greenwood.</>,
  },
  {
    src: visitors_19,
    alt: 'David and Arlene Yoshida',
    caption: <>David and Arlene Yoshida visited Greenwood in 2026.  David wanted to visit his old stomping ground where his parents, uncles and aunts were interned here. 
    <br /><br />
    Photos Courtesy of Arlene Nishi-Yoshida</>,
  },
  {
    src: visitors_20a,
    alt: 'Masako Oka Stilwell',
    caption: <>Masako Oka Stilwell was on the bus tour.  She wrote about the first Japanese Canadian nurse allowed to be employed by St. Paul’s Hospital in Vancouver in the 1930’s.  It took Fr. Benedict Quigley to pressure the hospital to hire Asians.  Nurse Dorothy Nakamachi was interned in Greenwood.</>,
  },
  {
    src: visitors_21,
    alt: 'Karen Koyanagi-Geiger',
    caption: <>Karen Koyanagi-Geiger is a writer of Senkusha series for Nikkei Voice and the Bulletin.</>,
  },
  {
    src: visitors_22,
    alt: 'Karen Koyanagi-Geiger',
    caption: <>Janet Mori of Vernon paid a visit to Nikkei Legacy Park</>,
  },
  {
    src: visitors_23,
    alt: 'Jason Higo',
    caption: <>Jason Higo visited Nikkei Legacy Park with Rebecca</>,
  },
  {
    src: visitors_24,
    alt: 'Daryl Storey',
    caption: <>Former student Daryl Storey paid a surprise visit.
    <br /><br />Photo Drew Storey</>,
  },
];


const VISITORS3_IMAGES: GalleryImage[] = [
  {
    src: visitors_25,
    alt: 'Yuks Watano',
    caption: <>Visitor Yuka Watano dropped in to visit Nikkei Legacy Park</>,
  },
  {
    src: visitors_26,
    alt: 'Fr. Gene Morishita-Miki and wife Bernadette',
    caption: <>Fr. Gene Morishita-Miki and wife Bernadette with their family visited Greenwood to find their family roots and the Catholic contribution at SHS</>,
  },
  {
    src: visitors_27,
    alt: 'Aaron Oye',
    caption: <>Aaron Oye brought his family to see his father’s plaque.<br /><br />Photo by Aaron Oye</>,
  },
  {
    src: visitors_28,
    alt: 'Sylvia Campbell',
    caption: <>Sylvia Campbell of Olympia, Washington with Dr. Paula Fujiwara of S.F. visited Nikkei Legacy Park to study nutritional value or lack thereof</>,
  },
  {
    src: visitors_29,
    alt: 'Nikita Kitagawa',
    caption: <>My former skipper from Cinnabar Valley Elementary School, Nikita Kitagawa paid a surprise visit to Nikkei Legacy Park.  Nikita was on her way to find out her grandparents’ New Denver internment site.</>,
  },
  {
    src: visitors_30,
    alt: 'Keiko Funahashi',
    caption: <>Keiko Funahashi of Nikkei Place and Mas Watanabe visited Nikkei Legacy Park.</>,
  },
  {
    src: visitors_31,
    alt: 'daughter Myma and mother Sachiko Okuda on the Tomoshibi internment bus tour to learn together the JC history.',
    caption: <>Daughter Myma and mother Sachiko Okuda on the Tomoshibi internment bus tour to learn together the JC history.</>,
  },
  {
    src: visitors_32,
    alt: 'Cindy Kitamura’s friend Kerri and her daughter Maddie',
    caption: <>Cindy Kitamura’s friend Kerri and her daughter Maddie dropped in for a short visit at the park.</>,
  },
  {
    src: visitors_33,
    alt: 'Harriet (Iwase) Miyagawa',
    caption: <>Another visitor to Nikkei Legacy Park is Harriet (Iwase) Miyagawa who wrote her biography “A Life Lived”.</>,
  },
  {
    src: visitors_34,
    alt: 'Yoko Nakagawa and Lurana Tasaka',
    caption: <>Yoko Nakagawa and Lurana Tasaka along with Kathleen Quo Vadis taking the photo in September, 2026.</>,
  },
  {
    src: visitors_35,
    alt: 'Bob Cowan',
    caption: <>Bob Cowan, former Kitsilano grad of 1956 came to Nikkei Legacy
    Park to learn the JC internment history.  He and his friend Paul were then on their way to New Denver.</>,
  },
  {
    src: visitors_36,
    alt: 'Daniel Hazen',
    caption: <>Daniel Hazen of Bailey, Colorado visited Nikkei Legacy Park September 23rd to place the peace cranes on the monument.  Bob has placed peace cranes in Hiroshima, Nagasaki, Pearl Harbor and now Greenwood!</>,
  },

];


const VISITORS4_IMAGES: GalleryImage[] = [
  
  {
    src: visitors_37,
    alt: 'Daniel Hazen',
    caption: <>Daniel Hazen of Bailey, Colorado visited Nikkei Legacy Park September 23rd to place the peace cranes on the monument.  Bob has placed peace cranes in Hiroshima, Nagasaki, Pearl Harbor and now Greenwood!</>,
  },
  {
    src: visitors_38,
    alt: 'Mori family',
    caption: <>Mori family visited Nikkei Legacy Park September 27th, 2026. Patrick Fung, Chuck, Debbie Mori-Fung, Dayton, Rachel-Claire and Kaylee enjoyed following their father, grandfather Isao’s footsteps while interned in Greenwood.</>,
  },
  {
    src: visitors_39,
    alt: 'American friends',
    caption: <>American friends came to visit.  Sylvia’s third visit but friend’s Teresa’s first from Idaho.</>,
  },
  {
    src: visitors_40,
    alt: 'Ian Hanomansing at Nikkei Legacy Park',
    caption: <>A famous CBC journalist paid a surprise visit just days before the garden’s grand opening in JULY OF 2025.</>,
  }
];

const MISC_IMAGES: GalleryImage[] = [
  {
    src: misc_1,
    alt: 'Ohairi Park',
    caption: <>Ohairi Park</>,
  },
  {
    src: misc_2,
    alt: 'Ohairi Park Flooding',
    caption: <>Ohairi Park Flooding, April to May 2018</>,
  },
  {
    src: misc_20,
    alt: 'Ohairi Park',
    caption: <>Ohairi Park with the original red bridge and picnic hut with no walls.</>,
  },
  {
    src: misc_21,
    alt: 'Ohairi Park',
    caption: <>Faux creek</>,
  },
  {
    src: misc_22,
    alt: 'Ohairi Park',
    caption: <>Walls added in 2015</>,
  },
  {
    src: ohairi_6,
    alt: 'Ohairi Park',
    caption: <>Old Ohairi Park slowly turning into NIkkei Legacy Park</>,
  },
  {
    src: fundraiser,
    alt: 'first major fundraiser ',
    caption: <>The first major fundraiser was held at Richmond’s St. Joseph the Worker gymnasium in 2017, and it was an overwhelming success.  It was the beginning of Nikkei Legacy Park to expand the interpretive panels and WWI JC veterans monument.  Thank you for all your support. </>,
  },
  {
    src: ohairi_7,
    alt: '2018 roadside signage was erected',
    caption: <>When the 2018 roadside signage was erected, the benches were moved to this location.  Ken Hamanishi was the unofficial mayor for the JC community.  Merlin Phelps was a community volunteer.</>,
  },
  {
    src: ohairi_8,
    alt: 'These two benches were from the Ohairi Park project around 1999-2000.',
    caption: <>These two benches were from the Ohairi Park project around 1999-2000.</>,
  },
  {
    src: ohairi_9,
    alt: 'These two benches were from the Ohairi Park project around 1999-2000.',
    caption: <>These two benches were from the Ohairi Park project around 1999-2000.</>,
  },
  {
    src: ohairi_10,
    alt: 'The old Ohairi Park slowly turning into Nikkei Legacy Park.',
    caption: <>The old Ohairi Park slowly turning into Nikkei Legacy Park.</>,
  },
];

const RESTORATION_IMAGES: GalleryImage[] = [
  {
    src: restoration9,
    alt: 'Beginning of Nikkei Legacy Park family plaque project 2016-17.',
    caption: <>This was the beginning of Nikkei Legacy Park family plaque project 2016-17.</>,
  },
  {
    src: restoration1,
    alt: 'Restoration Image 1',
    caption: <>Making of Nikkei Legacy Park front platform. Framing done by Greenwood Yardwork (2018)</>,
  },
  {
    src: restoration2,
    alt: 'Restoration Image 2',
    caption: <>Public Works pouring concrete (2018)</>,
  },
  {
    src: restoration3,
    alt: 'Restoration Image 3',
    caption: <>Making of Nikkei Legacy Park front platform. Framing done by Greenwood Yardwork (2018)</>,
  },
  {
    src: restoration4,
    alt: 'Restoration Image 4',
    caption: <>2018 ribbon-cutting for the new Nikkei Legacy Park.   Left to right: CAO Wendy Higashi, Everett Baker Grand Forks, MLA Katrina Conroy and Mayor Ed Smith.</>,
  },
  {
    src: restoration6,
    alt: 'Restoration Image 6',
    caption: <>Prepping to lay aggregates (2018).</>,
  },
  {
    src: restoration5,
    alt: 'Restoration Image 5',
    caption: <>The front platform taking shape (2018).</>,
  },
  {
    src: restoration7,
    alt: 'Restoration Image 7',
    caption: <>2019.</>,
  },
  {
    src: restoration10,
    alt: 'Nikkei Legacy Park Sign at Night',
    caption: <>Designer Cornel Hanson suggested adding the illuminated sign</>,
  },
];


const LANDSCAPING_IMAGES: GalleryImage[] = [
  {
    src: landscaping_1,
    alt: 'Landscaping Image 1',
    caption: <>Kunon Landscaping Company and Japonica Landscaping & Environment Farm Ltd and crew created a beautiful but serene 15th century rock garden (Karesansui) to enhance the landscape of Greenwood.  Kumpei Wakino, Yosuke, Myles Berney, Hiro Okusa.</>,
  },
  {
    src: landscaping_3,
    alt: 'Landscaping Image 3',
    caption: <>Greenwood Nikkei Memorial garden has made a significant improvement to the landscape of our community.  Many more people drop in to view the “ karekansui” dry garden..</>,
  },
  {
    src: landscaping_4,
    alt: 'Landscaping Image 4',
    caption: <>Greenwood Nikkei Memorial garden has made a significant improvement to the landscape of our community.  Many more people drop in to view the “ karekansui” dry garden.</>,
  },
  {
    src: landscaping_5,
    alt: 'Landscaping Image 5',
    caption: <>Greenwood Nikkei Memorial garden has made a significant improvement to the landscape of our community.  Many more people drop in to view the “ karekansui” dry garden.</>,
  },
  {
    src: landscaping_6,
    alt: 'Landscaping Image 6',
    caption: <>Greenwood Nikkei Memorial garden has made a significant improvement to the landscape of our community.  Many more people drop in to view the “ karekansui” dry garden.</>,
  },
  {
    src: landscaping_2,
    alt: 'Landscaping Image 2',
    caption: <>Winter scene:  Greenwood Nikkei Memorial Garden dedicated to the 1200 Japanese Canadians who came to Greenwood April 26th, 1942.  Most stayed and made their homes after 1945.  There are still a few JCs are still residing in this community.</>,
  },
  {
    src: landscaping_7,
    alt: 'Greenwood Public Works and Kunon and Japonica Landscaping crew',
    caption: <>Greenwood Public Works and Kunon and Japonica Landscaping crew before the start of the Greenwood Nikkei Memorial Japanese Garden project dedicated to the 1200 JCs sent to Greenwood.
</>,
  }
];


const FOOD_IMAGES: GalleryImage[] = [
  {
    src: food_1,
    alt: 'Nikkei Comfort Food',
    caption: <>This is “ma-ze gohan” to the Japanese Canadians.  It’s Takikomi gohan in Japan.  This maze gohan was made by late Martha (Masako Honda) Johnson.  It was her mom’s recipe.</>,
  },
  {
    src: food_2,
    alt: 'Nikkei Comfort Food',
    caption: <>My brother Kaz Tasaka retain old traditional food.  He made the spinach tsukemono and he still has his adult children harvest iwa nori.  Kaz meticulously cures the nori.</>,
  },
  {
    src: food_3,
    alt: 'Nikkei Comfort Food',
    caption: <>Fish and kabocha are staple meal in Steveston with ochazuke with furikake.</>,
  },
  {
    src: food_4,
    alt: 'Nikkei Comfort Food',
    caption: <>Umeboshi made by Susan Tasaka.</>,
  },
  {
    src: food_5,
    alt: 'Nikkei Comfort Food',
    caption: <>Voila!  Here is a typical Nikkei meal with side dishes.</>,
  },
  {
    src: food_7,
    alt: 'Nikkei Comfort Food',
    caption: <>This is homemade kinpira made from gobo (burdock) by Dianne Tasaka.</>,
  },
  {
    src: food_8,
    alt: 'Homemade manju',
    caption: <>Homemade manju by Steveston Buddhist Church.</>,
  },
  {
    src: spring2026_9,
    alt: 'Fuki',
    caption: <>Japanese early immigrants brought Fuki to Canada.     Initially, Fuki might have been the only source of Japanese food.  Therefore, wherever Fuki is found, there must have been a Japanese settlement in places like Cumberland and Salt Spring Island.  Later, Fuki was found in internment camps.</>,
  },
  {
    src: food_10,
    alt: 'Fuki',
    caption: <>Cooked Fuki.</>,
  },
  {
    src: food_9,
    alt: 'Shiso',
    caption: <>Shiso is another Japanese delicacy. They are used to enhance the flavour of umeboshi, sunomono and onigiri.</>,
  },
  {
    src: food_6,
    alt: 'Dr. Paula Fujiwara',
    caption: <>Dr. Paula Fujiwara, a renowned physician of San Francisco and Sylvia Campbell of Olympia, Washington visited Nikkei Legacy Park to research nutrition in Japanese American and JC diet during the internment years.</>,
  },

];

const GREENWOOD_IMAGES: GalleryImage[] = [
  {
    src: greenwood_1,
    alt: '80th Anniversary of the Japanese Canadian Internment commemoration was held in McArthur Centre in 2022.',
    caption: <>Southern Wave Music and Dance Society showcased Okinawan culture.</>,
  },
  {
    src: greenwood_2,
    alt: '80th Anniversary of the Japanese Canadian Internment commemoration was held in McArthur Centre in 2022.',
    caption: <>80th Anniversary of the Japanese Canadian Internment commemoration was held in McArthur Centre in 2022.  It was an overwhelming success with overflowing crowd.</>,
  },
  {
    src: greenwood_3,
    alt: '80th Anniversary of the Japanese Canadian Internment commemoration was held in McArthur Centre in 2022.',
    caption: <>80th Anniversary of the Japanese Canadian Internment commemoration was held in McArthur Centre in 2022.  It was an overwhelming success with overflowing crowd.</>,
  },
  {
    src: greenwood_4,
    alt: '80th Anniversary of the Japanese Canadian Internment commemoration was held in McArthur Centre in 2022.',
    caption: <>Slide show ran as MC explained Greenwood internment experiences.
    <br /><br />Photo Courtesy of Maureen Johnson</>,
  },
  {
    src: greenwood_5,
    alt: '80th Anniversary of the Japanese Canadian Internment commemoration was held in McArthur Centre in 2022.',
    caption: <>Jam-packed audience enjoyed learning and reliving those Greenwood years that cannot be replicated.
    <br /><br />Photo Courtesy of Maureen Johnson</>,
  },
  {
    src: greenwood_6,
    alt: 'Kayo Miki of San Francisco played the violin in honour of her father Ichio on video',
    caption: <>Kayo Miki of San Francisco played the violin in honour of her father Ichio on video</>,
  },
  {
    src: greenwood_7,
    alt: 'Tamika on keyboard',
    caption: <>Tamika on keyboard</>,
  },
  {
    src: greenwood_8,
    alt: 'Tamika Roberts who also played the guitar.',
    caption: <>Tamika Roberts who also played the guitar.</>,
  },
  {
    src: greenwood_9,
    alt: 'Yamabiko Taiko of Kelowna was another performer for the 80th Anniversary',
    caption: <>Yamabiko Taiko of Kelowna was another performer for the 80th Anniversary</>,
  },
];


const SNOW_FALLING_IMAGES: GalleryImage[] = [
  {
    src: snowFalling_1,
    alt: 'Snow Falling on Cedars Movie',
    caption: <>Snow Falling on Cedars Movie Poster
    <br /><br />Poster Courtesy of Kim Marti and Mary Nakagawa</>,
  },
  {
    src: snowFalling_2,
    alt: 'Big time news in Greenwood',
    caption: <>Big time news in Greenwood
    <br /><br />News Clipping Courtesy of George Yamaguchi</>,
  },
  {
    src: snowFalling_3,
    alt: 'Famous Japanese actress Yuko Koudo',
    caption: <>Famous Japanese actress Yuko Koudo.
    <br /><br />News Clipping Courtesy of George Yamaguchi</>,
  },
  {
    src: snowFalling_4,
    alt: 'Most or all Japanese Canadian locals were hired as extras.',
    caption: <>Most or all Japanese Canadian locals were hired as extras.
    <br /><br />News Clipping Courtesy of George Yamaguchi</>,
  },
  {
    src: snowFalling_5,
    alt: 'Arizo Tasaka’s last barber shop turned into a doctor’s office.',
    caption: <>Arizo Tasaka’s last barber shop turned into a doctor’s office.
    <br /><br />Photo Courtesy of George Yamaguchi</>,
  },
  {
    src: snowFalling_6,
    alt: 'Old court house now city hall and post office.',
    caption: <>Old court house now city hall and post office.  There was hardly any snow in Greenwood that year in 1998-99.
    <br /><br />Photo Courtesy of George Yamaguchi</>,
  },
  {
    src: snowFalling_7,
    alt: 'Simulated parade downtown Greenwood with local extras as parade watchers.',
    caption: <>Simulated parade downtown Greenwood with local extras as parade watchers.
    <br /><br />Photo Courtesy of George Yamaguchi</>,
  },
  {
    src: snowFalling_8,
    alt: 'Simulated parade downtown Greenwood with local extras as parade watchers.',
    caption: <>Simulated parade downtown Greenwood with local extras as parade watchers.
    <br /><br />Photo Courtesy of George Yamaguchi</>,
  },
  {
    src: snowFalling_9,
    alt: '',
  },
  {
    src: snowFalling_10,
    alt: 'Local extras posing before the shoot.  Hiromi Iizuka, Amy Terada and Aiko Terashita.',
    caption: <>Local extras posing before the shoot.  Hiromi Iizuka, Amy Terada and Aiko Terashita.</>,
  },
  {
    src: snowFalling_11,
    alt: 'Irene Terada and Aiko Terashita.  Ben and Taki Yamamura.  Insert is George Yamaguchi.',
    caption: <>Irene Terada and Aiko Terashita.  Ben and Taki Yamamura.  Insert is George Yamaguchi.</>,
  },
  {
    src: snowFalling_12,
    alt: 'Walking down to the bus station to be “evacuated” to Manzanar, California.',
    caption: <>Walking down to the bus station to be “evacuated” to Manzanar, California..</>,
  },
];


const SNOW_FALLING2_IMAGES: GalleryImage[] = [
  {
    src: snowFalling_13,
    alt: 'Ethan Hawkes was the star of the movie, and his wife then Uma Thurman accompanied him.',
    caption: <>Ethan Hawkes was the star of the movie, and his wife then Uma Thurman accompanied him.</>,
  },
  {
    src: snowFalling_14,
    alt: 'Nancy Yamamura and Val Collard with star Ethan Hawkes.',
    caption: <>Nancy Yamamura and Val Collard with star Ethan Hawkes.</>,
  },
  {
    src: snowFalling_15,
    alt: 'Old Nakagawa confectionary store and dry cleaner in the forefront and past the ice vendor was the Tasaka pool hall and barbershop.',
    caption: <>Old Nakagawa confectionary store and dry cleaner in the forefront and past the ice vendor was the Tasaka pool hall and barbershop.</>,
  },
  {
    src: snowFalling_16,
    alt: 'The old Bob Brown Store and Mook’s Snack Bar in the evening scene.',
    caption: <>The old Bob Brown Store and Mook’s Snack Bar in the evening scene.</>,
  },
  {
    src: snowFalling_17,
    alt: 'Guide to being an extra in a movie.',
    caption: <>Guide to being an extra in a movie.</>,
  },
  {
    src: snowFalling_18,
    alt: 'Parade scene in front of Larsen Pharmacy. ',
    caption: <>Parade scene in front of Larsen Pharmacy. </>,
  },
  {
    src: snowFalling_19,
    alt: 'trawberry farms in Greenwood',
    caption: <>Strawberry farms in Greenwood?  Beside is Okada/Kurita Meat Market in the 40’s, and later bought by Ed Hendry in 1951. It was Jarrell’s Clothing Store in more recent time.  In the movie it was Larsen’s Pharmacy.</>,
  },
  {
    src: snowFalling_20,
    alt: 'Getting ready for the scene to begin down Greenwood Street.',
    caption: <>Getting ready for the scene to begin down Greenwood Street.</>,
  },
  {
    src: snowFalling_21,
    alt: 'This scene shows Imai Elecrical Shop, Tanizawa Greenwood Bakery, Johnny’s Market,  old pharmacy and Tasaka barbershop and pool hall.',
    caption: <>This scene shows Imai Elecrical Shop, Tanizawa Greenwood Bakery, Johnny’s Market,  old pharmacy and Tasaka barbershop and pool hall.
        <br /><br />
        Photo courtesy of George Yamaguchi</>,
  },
  {
    src: snowFalling_22,
    alt: 'Preparation for the final court scene.  Evening shot where Ethan Hawkes slowly walked up towards the post office.',
    caption: <>Preparation for the final court scene.  Evening shot where Ethan Hawkes slowly walked up towards the post office.
        <br /><br />
        Photo courtesy of George Yamaguchi</>,
  },

];


const REUNION_IMAGES: GalleryImage[] = [
  {
    src: reunion_1,
    alt: 'Mary (Shigematsu) McKinnon, husband Bob, Rita (Bourgh) Frake and Dave Bombini.',
    caption: <>Mary (Shigematsu) McKinnon, husband Bob, Rita (Bourgh) Frake and Dave Bombini.
        <br /><br />
        Photo courtesy of Eileen (Miki) Murao</>,
  },
  {
    src: reunion_2,
    alt: '1963 grad Bruce Kellie and wife Myrna.',
    caption: <>1963 grad Bruce Kellie and wife Myrna.
        <br /><br />
        Photo courtesy of Eileen (Miki) Murao</>,
  },
  {
    src: reunion_3,
    alt: 'Lucy (Tasaka) Kitamura and Carol.',
    caption: <>Lucy (Tasaka) Kitamura and Carol.
        <br /><br />
        Photo courtesy of Eileen (Miki) Murao</>,
  },
  {
    src: reunion_4,
    alt: 'Bonnie (Haines) Folvik and Doreen (Kakuno) Campbell',
    caption: <>Bonnie (Haines) Folvik and Doreen (Kakuno) Campbell
        <br /><br />
        Photo courtesy of Eileen (Miki) Murao</>,
  },
  {
    src: reunion_5,
    alt: 'Linda (Kleman), Fred, Eileen (Miki) Murao',
    caption: <>Linda (Kleman), Fred, Eileen (Miki) Murao
        <br /><br />
        Photo courtesy of Eileen (Miki) Murao</>,
  },
  {
    src: reunion_6,
    alt: 'Bob, Mary and Rita',
    caption: <>Bob, Mary and Rita
        <br /><br />
        Photo courtesy of Eileen (Miki) Murao</>,
  },
  {
    src: reunion_7,
    alt: 'Jim Campbell and wife Doreen',
    caption: <>Jim Campbell and wife Doreen
        <br /><br />
        Photo courtesy of Eileen (Miki) Murao</>,
  },
  {
    src: reunion_8,
    alt: 'Robert Hamaguchi with Carol',
    caption: <>Robert Hamaguchi with Carol
        <br /><br />
        Photo courtesy of Eileen (Miki) Murao</>,
  },
  {
    src: reunion_9,
    alt: 'Lucy and Robert',
    caption: <>Lucy and Robert
        <br /><br />
        Photo courtesy of Eileen (Miki) Murao</>,
  },
  {
    src: reunion_10,
    alt: 'Ross Pomeroy and Chuck Tasaka',
    caption: <>Ross Pomeroy and Chuck Tasaka
        <br /><br />
        Photo courtesy of Eileen (Miki) Murao</>,
  },
  {
    src: reunion_11,
    alt: 'Donna and Dan Ishida with sister Matsy (Ishida) Oye.',
    caption: <>Donna and Dan Ishida with sister Matsy (Ishida) Oye.
        <br /><br />
        Photo by Robert Hamaguchi</>,
  },
  {
    src: reunion_12,
    alt: 'Two grads of 1956 attended the high school reunion July 18th, 2026.  It was Ken Hamanishi and Gail Hendry Shimizu’s 70th year since Fr during from high school.',
    caption: <>Two grads of 1956 attended the high school reunion July 18th, 2026.  It was Ken Hamanishi and Gail Hendry Shimizu’s 70th year since graduating from high school.
        <br /><br />
        Photo by Ellen Clements</>,
  },
  {
    src: reunion_13,
    alt: 'Two grads of 1956 attended the high school reunion July 18th, 2026.  It was Ken Hamanishi and Gail Hendry Shimizu’s 70th year since Fr during from high school.',
    caption: <>Two grads of 1956 attended the high school reunion July 18th, 2026.  It was Ken Hamanishi and Gail Hendry Shimizu’s 70th year since graduating from high school.
        <br /><br />
        Photo by Ellen Clements</>,
  },
  {
    src: reunion_14,
    alt: '1966 was Greenwood High School last grade 12 class to graduate.  Clare Tanaka Folvik celebrated her 60th year.  She was the only 1966 grad present.',
    caption: <>1966 was Greenwood High School last grade 12 class to graduate.  Clare Tanaka Folvik celebrated her 60th year.  She was the only 1966 grad present.</>,
  },
  {
    src: reunion_15,
    alt: 'Johnny Ikari did not attend school in Greenwood because he went to work at 14 years of age.  At the grad reunion, Johnny was the oldest guest at 98.',
    caption: <>Johnny Ikari did not attend school in Greenwood because he went to work at 14 years of age.  At the grad reunion, Johnny was the oldest guest at 98.</>,
  },
];


// const REUNION2_IMAGES: GalleryImage[] = [
//   {
//     src: reunion_14,
//     alt: '1966 was Greenwood High School last grade 12 class to graduate.  Clare Tanaka Folvik celebrated her 60th year.  She was the only 1966 grad present.',
//     caption: <>1966 was Greenwood High School last grade 12 class to graduate.  Clare Tanaka Folvik celebrated her 60th year.  She was the only 1966 grad present.</>,
//   },
//   {
//     src: reunion_15,
//     alt: 'Johnny Ikari did not attend school in Greenwood because he went to work at 14 years of age.  At the grad reunion, Johnny was the oldest guest at 98.',
//     caption: <>Johnny Ikari did not attend school in Greenwood because he went to work at 14 years of age.  At the grad reunion, Johnny was the oldest guest at 98.</>,
//   },
// ];

const MUSEUM_IMAGES: GalleryImage[] = [
  {
    src: museum_1,
    alt: 'Spotted Horse Mine',
    caption: <>Spotted Horse mine was one of many claims.  The building was elongated like a horse’s nose.  As children, we dared to walk inside the dark cave.</>,
  },
  {
    src: museum_2,
    alt: 'Greenwood Smelter',
    caption: <>Greenwood Smelter owned by American company strangely named B.C. Copper Smelter Co.</>,
  },
  {
    src: museum_3,
    alt: 'Map of Mining Claims',
    caption: <>Map of the many mining claims in the area.</>,
  },
  {
    src: museum_4,
    alt: 'Sikh Railroad Builders',
    caption: <>Sikhs built railroads from Mother Lode to the smelter.</>,
  },
  {
    src: museum_5,
    alt: 'Mineral Monument',
    caption: <>Mineral Monument.</>,
  },
  {
    src: museum_6,
    alt: 'Cooke Lumber Co.',
    caption: <>Cooke Lumber Co. where many JCs worked year round and for summer employment for university students.</>,
  },
  {
    src: museum_7,
    alt: 'Chinese Laundry',
    caption: <>Chinese Laundry on Gold and Silver Street.</>,
  },
  {
    src: museum_8,
    alt: 'Modiste Apparel Shop',
    caption: <>Modiste Apparel Shop</>,
  },
  {
    src: museum_9,
    alt: 'Gulley General Store',
    caption: <>Gulley General Store.</>,
  },
  {
    src: museum_10,
    alt: 'Building #3',
    caption: <>Later became #3 Building to the Japanese Canadian families.</>,
  },
  {
    src: museum_11,
    alt: 'Old phonograph or Chikounki',
    caption: <>Old phonograph or Chikounki to the Japanese Issei.</>,
  },
  {
    src: museum_12,
    alt: 'Algoma Hotel',
    caption: <>Algoma Hotel.  One of 26 hotels in town.</>,
  },
];


const MUSEUM2_IMAGES: GalleryImage[] = [
  {
    src: museum_13,
    alt: 'Famous outlaw who rode with Jesse James and Younger brothers in Missouri but died at the Sacred Heart Hospital in Greenwood.  He lived in Rock Creek.',
    caption: <>Famous outlaw who rode with Jesse James and Younger brothers in Missouri but died at the Sacred Heart Hospital in Greenwood.  He lived in Rock Creek.</>,
  },
  {
    src: museum_14,
    alt: 'Old Japanese ornaments and dolls on display.',
    caption: <>Old Japanese ornaments and dolls on display.</>,
  },
  {
    src: museum_15,
    alt: 'Tokonoma display with shoji screen.',
    caption: <>Tokonoma display with shoji screen.</>,
  },
  {
    src: museum_16,
    alt: 'Samurai Boys Day decoration.',
    caption: <>Samurai Boys Day decoration.</>,
  },
  {
    src: museum_17,
    alt: 'Arizo Tasaka made it to the museum where his certificate is displayed.',
    caption: <>Arizo Tasaka made it to the museum where his certificate is displayed.</>,
  },
  {
    src: museum_18,
    alt: 'Arizo Tasaka made it to the museum where his certificate is displayed.',
    caption: <>Arizo Tasaka made it to the museum where his certificate is displayed.</>,
  },
  {
    src: museum_19,
    alt: 'Japanese Canadians were given this plaque for their contribution to revive the city.',
    caption: <>Japanese Canadians were given this plaque for their contribution to revive the city.</>,
  },
  {
    src: museum_20,
    alt: 'Letter from George Hartley petitioning to keep the JCs in Greenwood.  The City made a stand to protest the ultimatum from the government,” Go East of the Rockies, or to Japan”.',
    caption: <>Letter from George Hartley petitioning to keep the JCs in Greenwood.  The City made a stand to protest the ultimatum from the government,” Go East of the Rockies, or to Japan”.</>,
  },
  {
    src: museum_21,
    alt: 'A typical 10’ x 10’ cubical as a family suite.  Bunkbeds took up much of the space.',
    caption: <>A typical 10’ x 10’ cubical as a family suite.  Bunkbeds took up much of the space.</>,
  },
  {
    src: museum_22,
    alt: 'Sacred Heart School and Church history',
    caption: <>Sacred Heart School and Church history.</>,
  },
  {
    src: museum_23,
    alt: 'Sacred Heart School and Church history',
    caption: <>Sacred Heart School and Church history.</>,
  },
  {
    src: museum_24,
    alt: 'Buddhist Butsudan Altar',
    caption: <>Buddhist Butsudan Altar.</>,
  },
  {
    src: museum_25,
    alt: 'Japanese dolls, plate and dishes display.',
    caption: <>Japanese dolls, plate and dishes display.</>,
  },
  {
    src: museum_26,
    alt: 'Kathleen, Doreen Maclean (Greenwood Museum supervisor), Yoko, Clare Folvik volunteer and Chuck reminisced at the museum.',
    caption: <>Kathleen, Doreen Maclean (Greenwood Museum supervisor), Yoko,
    Clare (Tanaka) Folvik volunteer and Chuck reminisced at the museum.</>,
  },
];


const KARIYA_IMAGES: GalleryImage[] = [
  {
    src: kariya_1,
    alt: 'Long line of athletic excellence of Isamu and Fumiko Kariya family.',
    caption: <>Long line of athletic excellence of Isamu and Fumiko Kariya family.
    This album is in the Greenwood Museum.  Paul Kariya was inducted in both NHL Hockey Hall of Fame and B.C. Sports Hall of Fame.  Material came from Sports Illustrated.
    T.K. was born in Greenwood in 1943 ar the old hospital.<br/><br />
        Photo courtesy of Greenwood Museum</>,
  },
  {
    src: kariya_2,
    alt: 'Long line of athletic excellence of Isamu and Fumiko Kariya family.',
    caption: <>Long line of athletic excellence of Isamu and Fumiko Kariya family.
    This album is in the Greenwood Museum.  Paul Kariya was inducted in both NHL Hockey Hall of Fame and B.C. Sports Hall of Fame.  Material came from Sports Illustrated.
    T.K. was born in Greenwood in 1943 ar the old hospital.<br/><br />
        Photo courtesy of Greenwood Museum</>,
  },
  {
    src: kariya_3,
    alt: 'Long line of athletic excellence of Isamu and Fumiko Kariya family.',
    caption: <>Long line of athletic excellence of Isamu and Fumiko Kariya family.
    This album is in the Greenwood Museum.  Paul Kariya was inducted in both NHL Hockey Hall of Fame and B.C. Sports Hall of Fame.  Material came from Sports Illustrated.
    T.K. was born in Greenwood in 1943 ar the old hospital.<br/><br />
        Photo courtesy of Greenwood Museum</>,
  },
  {
    src: kariya_4,
    alt: 'Long line of athletic excellence of Isamu and Fumiko Kariya family.',
    caption: <>Long line of athletic excellence of Isamu and Fumiko Kariya family.
    This album is in the Greenwood Museum.  Paul Kariya was inducted in both NHL Hockey Hall of Fame and B.C. Sports Hall of Fame.  Material came from Sports Illustrated.
    T.K. was born in Greenwood in 1943 ar the old hospital.<br/><br />
        Photo courtesy of Greenwood Museum</>,
  },
  {
    src: kariya_5,
    alt: 'Long line of athletic excellence of Isamu and Fumiko Kariya family.',
    caption: <>Long line of athletic excellence of Isamu and Fumiko Kariya family.
    This album is in the Greenwood Museum.  Paul Kariya was inducted in both NHL Hockey Hall of Fame and B.C. Sports Hall of Fame.  Material came from Sports Illustrated.
    T.K. was born in Greenwood in 1943 ar the old hospital.<br/><br />
        Photo courtesy of Greenwood Museum</>,
  },
  {
    src: kariya_6,
    alt: 'Long line of athletic excellence of Isamu and Fumiko Kariya family.',
    caption: <>Long line of athletic excellence of Isamu and Fumiko Kariya family.
    This album is in the Greenwood Museum.  Paul Kariya was inducted in both NHL Hockey Hall of Fame and B.C. Sports Hall of Fame.  Material came from Sports Illustrated.
    T.K. was born in Greenwood in 1943 ar the old hospital.<br/><br />
        Photo courtesy of Greenwood Museum</>,
  },
  {
    src: kariya_7,
    alt: 'Long line of athletic excellence of Isamu and Fumiko Kariya family.',
    caption: <>Long line of athletic excellence of Isamu and Fumiko Kariya family.
    This album is in the Greenwood Museum.  Paul Kariya was inducted in both NHL Hockey Hall of Fame and B.C. Sports Hall of Fame.  Material came from Sports Illustrated.
    T.K. was born in Greenwood in 1943 ar the old hospital.<br/><br />
        Photo courtesy of Greenwood Museum</>,
  },
  {
    src: kariya_8,
    alt: 'Long line of athletic excellence of Isamu and Fumiko Kariya family.',
    caption: <>Long line of athletic excellence of Isamu and Fumiko Kariya family.
    This album is in the Greenwood Museum.  Paul Kariya was inducted in both NHL Hockey Hall of Fame and B.C. Sports Hall of Fame.  Material came from Sports Illustrated.
    T.K. was born in Greenwood in 1943 ar the old hospital.<br/><br />
        Photo courtesy of Greenwood Museum</>,
  },
  {
    src: kariya_9,
    alt: 'Dusty Imoo is the son of Chris Imoo who came from Kaslo to Greenwood and lived in the #11 Building or Mellor Blk.',
    caption: <>Dusty Imoo is the son of Chris Imoo who came from Kaslo to Greenwood and lived in the #11 Building or Mellor Blk.<br/><br />
        Photo courtesy of Ritsuko (Imoo) Imai</>,
  },
  {
    src: kariya_10,
    alt: 'Dusty Imoo is the son of Chris Imoo who came from Kaslo to Greenwood and lived in the #11 Building or Mellor Blk.',
    caption: <>Dusty Imoo is the son of Chris Imoo who came from Kaslo to Greenwood and lived in the #11 Building or Mellor Blk.<br/><br />
        Photo courtesy of Ritsuko (Imoo) Imai</>,
  },
];

const BUILDING_IMAGES: GalleryImage[] = [
  {
    src: misc_10,
    alt: 'Building #1',
    caption: (
      <>
        #1 Building on the right, next is Windsor Hotel and Guess Block (Greenwood Grocery) and now Copper Eagle. #1 Building is where about 90 people were squeezed on each floor with one stove and one toilet.
        <br /><br />
        Photo courtesy of Greenwood Museum
      </>
    ),
  },
  {
    src: building1_text,
    alt: 'Building #1',
  },
  {
    src: misc_3,
    alt: 'Building #2',
    caption: (
      <>
        #2 Building was formerly Armstrong Hotel. During the internment part of the building was the
        hospital and the rest were accommodation for the new arrivals. In the 50’s became extra classrooms when Sacred Heart School closed down in 1954.
        <br /><br />
        Photo courtesy of Greenwood Museum
      </>
    ),
  },
  {
    src: misc_4,
    alt: 'Building #2',
    caption: (
      <>
        The back view of the #2 Building.
        <br /><br />
        Photo courtesy of Greenwood Museum
      </>
    ),
  },
  {
    src: building2_2,
    alt: 'Building #2',
    caption: (
      <>
        The former Armstrong Hotel turned hospital and internment housing (1940’s) to extra classrooms (1954) burnt to the ground in July of 1957.  Area is now the Thrift Shop and Senior Centre. 
        <br /><br />
        Photo courtesy of Joan Scott Tice
      </>
    ),
  },
  {
    src: building2_3,
    alt: 'Building #2',
    caption: (
      <>
        The former Armstrong Hotel turned hospital and internment housing (1940’s) to extra classrooms (1954) burnt to the ground in July of 1957.  Area is now the Thrift Shop and Senior Centre. 
        <br /><br />
        Photo courtesy of Joan Scott Tice
      </>
    ),
  },
  {
    src: building2_4,
    alt: 'Building #2',
    caption: (
      <>
        The former Armstrong Hotel turned hospital and internment housing (1940’s) to extra classrooms (1954) burnt to the ground in July of 1957.  Area is now the Thrift Shop and Senior Centre. 
        <br /><br />
        Photo courtesy of Joan Scott Tice
      </>
    ),
  },
  {
    src: misc_9,
    alt: 'Building #3',
    caption: (
      <>
        #3 Building for the Japanese Canadians became McArthur Centre.
        <br /><br />
        Photo courtesy of Greenwood Museum
      </>
    ),
  },
  {
    src: building3_text,
    alt: 'Building #3',
  },
  {
    src: misc_5,
    alt: 'Building #4',
    caption: (
      <>
        #4 Building for the Japanese Canadians and Rendell Block to the locals (#8 and #9 Buildings were beside #4 Building).
        <br /><br />
        Photo courtesy of Greenwood Museum
      </>
    ),
  },
  {
    src: building4_text,
    alt: 'Building #4',
  },
  {
    src: misc_11,
    alt: 'Buildings 5, 7 and 11',
    caption: (
      <>
        #5 Building (left) - Miller Block, #7 Building (middle), #11 Building (right) - Mellor Block. 
        <br /><br />
        Photo courtesy of Greenwood Museum
      </>
    ),
  },
  {
    src: misc_8,
    alt: '#10 Building',
    caption: <>#10 building that later became primary classroom, boxing gym and presently the Greenwood Volunteer Fire Dept.
        <br /><br />
        Photo courtesy of Eiko Kimoto</>,
  },
  {
    src: building10_text,
    alt: 'Building #10',
  },
  {
    src: misc_7,
    alt: 'Sacred Heart Catholic Church',
    caption: (
      <>Sacred Heart Catholic Church.  Built in 1898, but officially opened in 1901 where many Japanese Canadian Catholics attended Mass.</>
    ),
  },
  {
    src: misc_37,
    alt: 'Sacred Heart Catholic Church Inside',
    caption: (
      <>View of the inside of Sacred Heart Church.  Church was full every Sunday.
        <br /><br />
        Photo courtesy of Greenwood Museum</>
    ),
  },
  {
    src: misc_34,
    alt: 'Hunter Kenrick Building',
    caption: (
      <>Hunter-Kendrick Building had Cowdrill Surplus Store (left) to supply beds and stoves for the JCs.  Jewel Theatre (right) showing Hollywood and Japanese movies on the weekend.  Upstairs was for Boy Scouts and Cubs.
        <br /><br />
        Photo courtesy of Greenwood Museum</>
    ),
  },
  {
    src: misc_35,
    alt: 'Ice Rink',
    caption: (
      <>The old natural ice curling rink was located where the Route 3 Race Track next to Nikkei Legacy Park.
        <br /><br />
        Photo courtesy of Greenwood Museum</>
    ),
  },
];


const BUILDING2_IMAGES: GalleryImage[] = [
  {
    src: misc_36,
    alt: 'Greenwood School',
    caption: (
      <>Greenwood Elementary-High School on Government Street now burnt down where many Nikkei children attended.  School was built in 1953.
        <br /><br />
        Photo courtesy of Greenwood Museum</>
    ),
  },
  {
    src: buildingArticle_1,
    alt: '',
  },
  // {
  //   src: buildingArticle_2,
  //   alt: '',
  //   caption: (
  //     <>Under the Greenwood Museum, Rita Daminato and Ginny Kelly collected all these documents with the Secretary of States of Kelowna.  </>
  //   ),
  // },
  // {
  //   src: buildingArticle_3,
  //   alt: '',
  //   caption: (
  //     <>Under the Greenwood Museum, Rita Daminato and Ginny Kelly collected all these documents with the Secretary of States of Kelowna.  </>
  //   ),
  // },
  // {
  //   src: buildingArticle_4,
  //   alt: '',
  //   caption: (
  //     <>Under the Greenwood Museum, Rita Daminato and Ginny Kelly collected all these documents with the Secretary of States of Kelowna.  </>
  //   ),
  // },
  // {
  //   src: buildingArticle_5,
  //   alt: '',
  //   caption: (
  //     <>Under the Greenwood Museum, Rita Daminato and Ginny Kelly collected all these documents with the Secretary of States of Kelowna.  </>
  //   ),
  // },
  {
    src: buildings_1,
    alt: '',
    caption: (
      <> Greenwood Sports Arena built in 1910 provided pubic skating on natural ice, ice carnival, hockey, broomball and basketball.  Next door was natural ice curling rink.</>
    ),
  },
  {
    src: buildings_2,
    alt: '',
    caption: (
      <>Greenwood Public School which burnt down on New Year's Eve in 1951.  Many Japanese Canadian students attended high school after finishing grade 8 at Sacred Heart School.  Some students who attended United Church kindergarten attended elementary school.</>
    ),
  },
  {
    src: buildings_3,
    alt: '',
    caption: (
      <>This is a rendering by Angela Hayashi of the Greenwood Elementary-High School on Government Street that was built in 1953.  This school also burnt down.</>
    ),
  },
];

const BW_IMAGES: GalleryImage[] = [
  {
    src: misc_12,
    alt: 'Greenwood 1942',
    caption: (
      <>
        Panoramic view of Greenwood 1942
        <br /><br />
        Photo courtesy of Greenwood Museum
      </>
    ),
  },
  {
    src: misc_13,
    alt: 'Greenwood 1942',
    caption: (
      <>
        Greenwood 1942: the first days of arriving in Greenwood, getting off the train, walking to
        the buildings that JCs were designated
        <br /><br />
        Photo courtesy of Greenwood Museum
      </>
    ),
  },
  {
    src: misc_14,
    alt: 'Greenwood 1942',
    caption: (
      <>
        Registering at the Greenwood Court House.
        <br /><br />
        Photo courtesy of Greenwood Museum
      </>
    ),
  },
  {
    src: misc_6,
    alt: 'Ladies working at BC Security Commission office.',
    caption: ( 
      <>Ladies working at BC Security Commission office.
        <br /><br />
        Photo courtesy of Greenwood Museum</>
    ),
  },

];

const LOCATIONS_IMAGES: GalleryImage[] = [
  {
    src: location_1,
    alt: 'Old Mother Lode Mine',
    caption: (
      <>
        Old Mother Lode mine where the copper was transported to the smelter.  Maeda family visiting the site.
        <br /><br />
        Photo courtesy of Greenwood Museum
      </>
    ),
  },
    {
    src: location_2,
    alt: 'Greenwood City Park',
    caption: (
      <>
        Greenwood City Park where Lions Park is now located.  Children played on the swings and teeter-totter.  JC children called it (bucking) bronco.  Daring children on the swings would go as high as possible and then jump off at its peak.
        <br /><br />
        Photo courtesy of Greenwood Museum
      </>
    ),
  },
    {
    src: location_3,
    alt: 'Greenwood City Park Pond',
    caption: (
      <>
        At the park, children called it THE POND where they swam in the summer and skated in the winter.  You might see a raft. Special events were held at the park. 
        <br /><br />
        Photo courtesy of Greenwood Museum
      </>
    ),
  },
    {
    src: location_4,
    alt: 'Old Smelter in Anaconda',
    caption: (
      <>
        Old smelter in Anaconda just south-west of Greenwood.  250,000 bricks were used to build the tall chimney.
        <br /><br />
        Photo courtesy of Greenwood Museum
      </>
    ),
  },
    {
    src: location_5,
    alt: 'B.C. Security Commission Garden',
    caption: (
      <>
        B.C. Security Commission Garden:  BCSC found a plot of land by the creek towards the smelter for ‘apartment’ dwellers.  You could see elderly men and women carrying a large okaki tin full of water from the creek.  Men made sprinkler device by drilling holes on the bottom of the old tobacco can and a short handle that went through both sides of the can.
      </>
    ),
  },
  {
    src: location_6,
    alt: 'Post Office',
    caption: (
      <>
        Post Office opened in 1915, but the clock was installed in 1914.  Custom Office was upstairs.  During the war years, Nancy Asahina worked here until college back east.  Molly Fukui was employed after Nancy and later became post mistress of Greenwood.  Mrs. Yoshiko Hamanishi worked there part-time.
      </>
    ),
  },
  {
    src: location_7,
    alt: 'Barrett House',
    caption: (
      <>
        Once Barrett House.  Mayor W.E. McArthur Sr lived in this house while he was a mayor handling the affairs of the Japanese Canadians.
      </>
    ),
  },
  {
    src: location_8,
    alt: 'Court House',
    caption: (
      <>
        Court House and office of the Supreme Court of B.C.  There was a jail in the basement. Presently, it's the City Hall.
      </>
    ),
  },

];

const BW_IMAGES_2: GalleryImage[] = [
  {
    src: misc_17,
    alt: 'Fr. Benedict and Mayor McArthur',
    caption: <>Father Benedict Quigley (left) and Mayor W.E. McArthur Sr (right).  Responsible for making Greenwood the first internment site
        <br /><br />
        Photo courtesy of Greenwood Museum</>,
  },
  {
    src: misc_18,
    alt: 'Train ride to Greenwood',
    caption: <>Train ride to Greenwood (1942). Father Matthias making sure the parishioners are comfortable. Little boy in the front is Isao Mori
        <br /><br />
        Photo courtesy of Greenwood Museum</>,
  },
  {
    src: misc_19,
    alt: 'Getting off the train and meeting a welcoming group from Mayor McArthur and Franciscan Sisters.',
    caption: (
      <>Sr. Jerome (left) and Sr. Eugenia (right) were at the train station  to greet their parishioners.
        <br /><br />
        Photo courtesy of Greenwood Museum</>
    ),
  },
  {
    src: misc_16,
    alt: 'Greenwood 1942',
    caption: (
      <>
        RCMP and BCSC supervising the arrival of the Japanese Canadians.
        <br /><br />
        Photo courtesy of Greenwood Museum
      </>
    ),
  },
  {
    src: misc_15,
    alt: 'Greenwood 1942',
    caption: (
      <>
        Greenwood 1942 First day
        <br /><br />
        Photo courtesy of Greenwood Museum
      </>
    ),
  },
    {
      src: misc_27,
      alt: 'RCMP',
      caption: (
        <>Fumi Matsubuchi with RCMP and BCSC Leonard Cowdrill.
          <br /><br />
          Photo courtesy of Greenwood Museum</>
      ),
    },
  {
    src: misc_40,
    alt: 'Greenwood 1942',
    caption: (
      <>
        Dentist Dr. George Ishiwara was sent to provide dental care to the JCs.
        <br /><br />
        Photo courtesy of Vyvyan Dorsett
      </>
    ),
  },
  {
    src: misc_41,
    alt: 'Greenwood 1942',
    caption: (
      <>
        Mrs. Ishiwara (Shimokura) with daughter Vyvyan near Bob Brown Store and Rendell Block (#4 Building) in the background.  Empty lot behind later became Mook’s Cafe. 
        <br /><br />
        Photo courtesy of Vyvyan Dorsett
      </>
    ),
  },
  {
    src: misc_42,
    alt: 'Greenwood 1942',
    caption: (
      <>
        Sacred Heart School couldn’t accommodate 364 children in a four-room school therefore half of the students attended class in the morning and the other half in the afternoon.
      </>
    ),
  },
  {
    src: misc_43,
    alt: 'Greenwood 1942',
    caption: (
      <>
        Early arrivals in 1942 were placed in #5 Building (Miller Block).
      </>
    ),
  },
  {
    src: misc_44,
    alt: 'Greenwood 1942',
    caption: (
      <>
        Greenwood Hospital Staff.
        <br /><br />
        Photo courtesy of Molly Fukui
      </>
    ),
  },
  {
    src: misc_45,
    alt: 'Greenwood 1942',
    caption: (
      <>
        Sacred Heart Church Confirmation Day.
        <br /><br />
        Photo courtesy of Mitsy Sasaki
      </>
    ),
  },
  {
    src: misc_46,
    alt: 'Greenwood 1942',
    caption: (
      <>
        Nurses Aides.
        <br /><br />
        Photo courtesy of Molly Fukui
      </>
    ),
  },
  {
    src: misc_47,
    alt: 'Greenwood 1942',
    caption: (
      <>
        Twosome Molly Madokoro and Jim Fukui later got married.
        <br /><br />
        Photo courtesy of Molly Fukui
      </>
    ),
  },
  {
    src: misc_48,
    alt: 'Greenwood 1942',
    caption: (
      <>
        One of the first friendships in Greenwood.  Teresa Kurisu taught Marion Maclean piano and they became \'life-long\' friends even though they lost touch.  Teresa followed her parents to Japan in 1946.  An article is written in Discover Nikkei (Resources).
        <br /><br />
        Photo courtesy of Teresa Ogawa
      </>
    ),
  },
];

const FAREWELL_IMAGES: GalleryImage[] = [  
  {
    src: farewell_1,
    alt: 'Greenwood Japanese Canadians chose to go on the “exchange” ship in 1943',
    caption: <>Greenwood Japanese Canadians chose to go on the “exchange” ship in 1943. 
        <br /><br />
        Courtesy of Boundary Times</>,
  },
  {
    src: farewell_2,
    alt: 'Greenwood Japanese Canadians chose to go on the “exchange” ship in 1943',
    caption: <>Greenwood Japanese Canadians chose to go on the “exchange” ship in 1943. 
        <br /><br />
        Courtesy of Boundary Times</>,
  },
  {
    src: farewell_3,
    alt: 'Greenwood Japanese Canadians chose to go on the “exchange” ship in 1943',
    caption: <>Greenwood Japanese Canadians chose to go on the “exchange” ship in 1943. 
        <br /><br />
        Courtesy of Boundary Times</>,
  },
      {
      src: internment1946_1,
      alt: 'Greenwood put on a skit for those leaving for Japan or East of the Rockies in 1945-46.',
      caption: (
        <>Greenwood put on a skit for those leaving for Japan or East of the Rockies in 1945-46.</>
      ),
    },
  {
    src: farewell_4,
    alt: 'Train station was a bustling place after 1945',
    caption: <>Train station was a bustling place after 1945.  People were leaving east of the Rockies or to Japan even though the City wrote a letter of protest to keep the Japanese Canadians in Greenwood.
        <br /><br />
        Courtesy of Monica Yuasa-Matsubuchi</>,
  },
  {
    src: farewell_5,
    alt: 'At the station, there were many tears when good friends or relatives were leaving Greenwood.',
    caption: <>At the station, there were many tears when good friends or relatives were leaving Greenwood.</>,
  },
  {
    src: farewell_6,
    alt: 'Leaving Greenwood was bittersweet.',
    caption: <>Leaving Greenwood was bittersweet.  They were leaving a safe 'internment camp' but they were also leaving to find better opportunities in big cities like Toronto or Montreal.</>,
  },
  {
    src: farewell_7,
    alt: 'Leaving Greenwood was bittersweet.',
    caption: <>By the 1950's, Japanese Canadians were given the freedom as Canadian citizens so they were able to move back to the coast like former fishermen to resume their occupation in Steveston.  There were more job opportunities in cities like Vancouver.</>,
  },
  {
    src: farewell_8,
    alt: 'train station scene is Greenwood',
    caption: <>This train station scene is Greenwood.  Young lady far left with books is Nobuko Hamanishi.  Older lady with a bag in her arms is Tei Terashita.  Lady with glasses on the train steps is Mrs. Kawabata.
</>,
  }
];

const INTERNEES_IMAGES: GalleryImage[] = [
    {
      src: misc_23,
      alt: 'Father Katsuno',
      caption: (
        <>Father Peter Katsuno (Sacred Heart High School in the background)
          <br /><br />
          Photo courtesy of Greenwood Museum</>
      ),
    },
    {
      src: misc_25,
      alt: 'Nikkei girls',
      caption: (
        <>Young Nisei girls hiking up to the smelter for a picnic.
          <br /><br />
          Photo courtesy of Greenwood Museum</>
      ),
    },
    {
      src: misc_26,
      alt: 'Greenwood mothers',
      caption: (
        <>Greenwood mothers 1940s
          <br /><br />
          Photo courtesy of Greenwood Museum</>
      ),
    },
    {
      src: misc_28,
      alt: 'Embroidery Club',
      caption: (
        <>Greenwood Embroidery Club 1940s
          <br /><br />
          Photo courtesy of Greenwood Museum</>
      ),
    },
    {
      src: misc_29,
      alt: 'Iwasaki and Yuasa ladies.',
      caption: (
        <>Iwasaki and Yuasa ladies.
          <br /><br />
          Photo courtesy of Moira Matsubuchi-Shaw</>
      ),
    },
    {
      src: misc_30,
      alt: 'Greenwood boys',
      caption: (
        <>Teenage JC and local boys
          <br /><br />
          Photo courtesy of Francis Nakagawa</>
      ),
    },
    {
      src: misc_31,
      alt: 'United Church',
      caption: (
        <>Unitd Church group in Greenwood, 1940s
          <br /><br />
          Photo courtesy of United Church of Canada</>
      ),
    },
    {
      src: misc_32,
      alt: 'Sacred Heart School Grade 8 grad class 1945-46',
      caption: (
        <>Sacred Heart School Grade 8 grad class 1945-46
          <br /><br />
          Photo courtesy of Francis Nakagawa</>
      ),
    },
    {
      src: misc_33,
      alt: 'Fumi Nasu’s wedding with Maid of Honour Mitsi Sasaki',
      caption: (
        <>Fumi Nasu’s wedding with Maid of Honour Mitsi Sasaki
          <br /><br />
          Photo courtesy of Mytsuu Fugeta</>
      ),
    },
    {
      src: misc_24,
      alt: 'GHS students in 1946',
      caption: (
        <>Greenwood Public High School students circa 1946-47
          <br /><br />
          Photo courtesy of Greenwood Museum</>
      ),
    },
    {
      src: misc_38,
      alt: 'Greenwood mothers picking potatoes',
      caption: (
        <>Greenwood mothers woke up early in the morning to pick potatoes in Midway.  Students picked before school commenced.
          <br /><br />
          Photo courtesy of Greenwood Museum</>
      ),
    },
    {
      src: misc_39,
      alt: 'Mrs. Den Oye and Mrs. Ruth Hamaguchi',
      caption: (
        <>Mrs. Den Oye with a dog and Mrs. Ruth Hamaguchi with a child posed in front of the woodshed that was the children’s playground where ‘Katana kiri and Bang Bang’ were played and many more games.
          <br /><br />
          Photo courtesy of Greenwood Museum</>
      ),
    },
    {
      src: internees_13,
      alt: 'Laura Tanaka',
      caption: (
        <>Laura Tanaka was the first JC baby born in 1942.  Laura was named after Laura Rendell, the head nurse.
        <br /><br />
          Photo courtesy of Greenwood Museum</>
      ),
    },
    {
      src: internees_14,
      alt: 'First JC marriage in Greenwood',
      caption: (
        <>First JC marriage in Greenwood in 1943.  Tatsuo and Lily Onodera.
        <br /><br />
          Photo courtesy of Greenwood Museum</>
      ),
    },
];

const INTERNEES2_IMAGES: GalleryImage[] = [

    {
      src: interneeArticle_1,
      alt: '',
      caption: (
        <>
          Courtesy of Ginny Kelly and Rita Daminato for their project under Art Gough of Greenwood Museum collected these materials.</>
      ),
    },
    {
      src: interneeArticle_2,
      alt: '',
      caption: (
        <>
          Courtesy of Ginny Kelly and Rita Daminato for their project under Art Gough of Greenwood Museum collected these materials.</>
      ),
    },
    {
      src: interneeArticle_3,
      alt: '',
      caption: (
        <>Peter Boliszczuk, a volunteer firefighter, was sifting through old files and he came upon these letters during the internment years.</>
      ),
    },
    {
      src: interneeArticle_4,
      alt: '',
      caption: (
        <>Peter Boliszczuk, a volunteer firefighter, was sifting through old files and he came upon these letters during the internment years.</>
      ),
    },
    {
      src: interneeArticle_5,
      alt: '',
      caption: (
        <>Peter Boliszczuk, a volunteer firefighter, was sifting through old files and he came upon these letters during the internment years.</>
      ),
    },
    {
      src: misc_49,
      alt: 'Japanese Canadian old-timers who remained in Greenwood.',
      caption: (
        <>Japanese Canadian old-timers who remained in Greenwood.</>
      ),
    },
    {
      src: internees_6,
      alt: 'Jim Tateyama with aunt Ume-chan (Hamanishi) Kozai',
      caption: (
        <>Little boy is Jim Tateyama with aunt Ume-chan (Hamanishi) Kozai.  House in the background left is where Madame Kiyoko Tanaka-Goto stayed.</>
      ),
    },
    {
      src: internees_7,
      alt: 'Kimi Kutsukake and daughter Naomi',
      caption: (
        <>Kimi Kutsukake and daughter Naomi.</>
      ),
    },
    {
      src: internees_8,
      alt: 'Back Gladys Floyd and Ruby Noda. Front: ? Anna Fujisawa and Hedy Shimono  photo: Gladys Floyd',
      caption: (
        <>Back Gladys Floyd and Ruby Noda. Front: ? Anna Fujisawa and Hedy Shimono  
          <br /><br />
          Photo courtesy of Gladys Floyd</>
      ),
    },
    {
      src: internees_9,
      alt: 'Early class photo of Greenwood High School',
      caption: (
        <>Early class photo of Greenwood High School 
          <br /><br />
          Photo courtesy of Greenwood Museum</>
      ),
    },
    {
      src: internees_10,
      alt: 'Graduation Midori Miyashita, Sumi Tabata and Miho Hasebe.',
      caption: (
        <>Graduation Midori Miyashita, Sumi Tabata and Miho Hasebe.
          <br /><br />
          Photo courtesy of Ron Koyanagi</>
      ),
    },
    {
      src: internees_11,
      alt: '',
      caption: (
        <>Nancy Araki and Barbara Sakamoto are taking a break.
          <br /><br />
          Photo courtesy of Ron Koyanagi</>
      ),
    },
    {
      src: internees_12,
      alt: 'Teresa Kurisu and Marion Maclean',
      caption: (
        <>Teresa Kurisu and Marion Maclean became fast friends when Teresa’s mother got sick and was placed in Windsor Hotel of Marion’s parents.</>
      ),
    },

  ];

 const MEMOIRS_IMAGES: GalleryImage[] = [

    {
      src: internees_4,
      alt: 'Tsuneo Miki',
      caption: (
        <>Tsuneo Miki is left holding the bag when they got off the train in Greenwood.</>
      ),
    },
    {
      src: miki,
      alt: 'Tsuneo Miki Panel',
    },

  ];

 const KOZO_IMAGES: GalleryImage[] = [
    {
      src: kozo_1,
      alt: 'Hamaguchi Boys: Jiro, Miki, Tak, Shogo and Ted.',
      caption: (
        <>Hamaguchi Boys: Jiro, Miki, Tak, Shogo and Ted.</>
      ),
    },
    {
      src: kozo_2,
      alt: '”Slum Dogs” of Greenwood',
      caption: (
        <>Mitsui-chan who worked at Hotel Vancouver came to Greenwood around 1948 to take a photo of the 'Slum Dogs' of Greenwood.  Translation into English.  Hachiro, Yayeko, Yoko, Stephen, Betty Kariya, Kazue Yoshida, Kikuko and Kazuko.</>
      ),
    },
    {
      src: kozo_3,
      alt: 'Swimming Hole at First Bridge. 40’s kids taking a break.',
      caption: (
        <>Swimming Hole at First Bridge. 40’s kids taking a break.
          <br /><br />
          Photo courtesy of Greenwood Museum</>
      ),
    },
    {
      src: kozo_4,
      alt: 'United Church kindergarten graduation.',
      caption: (
        <>United Church kindergarten graduation.</>
      ),
    },
    {
      src: kozo_5,
      alt: 'Classic photo of integration.',
      caption: (
        <>Classic photo of integration.</>
      ),
    },
    {
      src: kozo_7,
      alt: 'Children are all dressed up.  Labour Day?',
      caption: (
        <>Children are all dressed up.  Labour Day?</>
      ),
    },
    {
      src: kozo_8,
      alt: 'Greenwood Kozo',
      caption: (
        <>
          Photo courtesy of George Takahashi (Ontario).</>
      ),
    },
    {
      src: kozo_9,
      alt: 'Greenwood Kozo',
      caption: (
        <>
          Photo courtesy of George Takahashi (Ontario).</>
      ),
    },
    {
      src: kozo_10,
      alt: 'Greenwood Kozo',
      caption: (
        <>
          Photo courtesy of George Takahashi (Ontario).</>
      ),
    },
    {
      src: kozo_11,
      alt: 'Greenwood Kozo',
      caption: (
        <>Greenwood children loved climbing Jubilee Mt.
        <br/><br/>
          Photo courtesy of Greenwood Museum</>
      ),
    },

  ];

const HOUSING_IMAGES: GalleryImage[] = [
    {
      src: housing1943_4,
      alt: '1943 census',
      caption: (
        <>Map on the Wall.
          <br /><br />
          Donated by Greenwood Museum with grant from JCLS</>
      ),
    },
    {
      src: housing1943_1,
      alt: '1943 Map',
      caption: (
        <>Map with family names pasted.
          <br /><br />
          Photo courtesy of Greenwood Museum</>
      ),
    },
    {
      src: housing1943_3,
      alt: '1943 census',
      // caption: (
      //   <>1943 Japanese Canadian Housing census of Greenwood City.  Some stayed in “self-supporting” houses shared by three or four families.
      //     <br /><br />
      //     Photo courtesy of Greenwood Museum</>
      // ),
    },
    {
      src: housing1943_2,
      alt: '1943 census',
      // caption: (
      //   <>1943 Japanese Canadian Housing census of Greenwood City.  Some stayed in “self-supporting” houses shared by three or four families.
      //     <br /><br />
      //     Photo courtesy of Greenwood Museum</>
      // ),
    },
    {
      src: housing1943_5,
      alt: '1950s Downtown Greenwood',
      caption: (
        <>This is a diagram of downtown Greenwood that shows where businesses and shops were located in the 50’s.  Street omitted between the library and #5 Building.</>
      ),
    },
];

const LAOBUR_DAY_IMAGES: GalleryImage[] = [
    {
      src: labourDay_2,
      alt: 'Labour Day 1940s',
      caption: (
        <>Mayor McArthur asked Sacred Heart School parents and Sisters to participate in the annual local Labour Day celebration to “break the ice”.  It was a big success.
          <br /><br />
          Photo courtesy of Greenwood Museum</>
      ),
    },  
  {
      src: labourDay_1,
      alt: 'Labour Day 1940s',
      caption: (
        <>The beginning float entrance.  Notice Marion Maclean enjoyed being part of the Japanese Canadian float.
          <br /><br />
          Photo courtesy of Greenwood Museum</>
      ),
    },
    {
      src: labourDay_3,
      alt: 'Labour Day 1940s',
      caption: (
        <>Labour Day parade in the 1940s.  
          <br /><br />
          Photo courtesy of Greenwood Museum</>
      ),
    },
    // {
    //   src: labourDay_4,
    //   alt: 'Labour Day 1940s',
    //   caption: (
    //     <>Sacred Heart School float representing the provinces of Canada.
    //       <br /><br />
    //       Photo courtesy of Greenwood Museum</>
    //   ),
    // },
    {
      src: labourDay_5,
      alt: 'Labour Day 1940s',
      caption: (
        <>CGIT United Church girls marching.
          <br /><br />
          Photo courtesy of Greenwood Museum</>
      ),
    },
    {
      src: labourDay_7,
      alt: 'Labour Day 1940s',
      caption: (
        <>Labour Day parade was a big event in Greenwood. 
          <br /><br />
          Photo courtesy of Greenwood Museum</>
      ),
    },
    {
      src: labourDay_6,
      alt: 'Labour Day 1940s',
      caption: (
        <>Sacred Heart School float.  
          <br /><br />
          Photo courtesy of Francis Nakagawa</>
      ),
    },
    {
      src: labourDay_8,
      alt: 'Labour Day 1940s',
      caption: (
        <>Japanese kimono was a crowd-pleaser. 
          <br /><br />
          Photo courtesy of Greenwood Museum</>
      ),
    },
    {
      src: labourDay_9,
      alt: 'Labour Day 1940s',
      caption: (
        <>Sacred Heart School Kindergarden float.  
          <br /><br />
          Photo courtesy of Greenwood Museum</>
      ),
    },
    {
      src: labourDay_10,
      alt: 'Labour Day 1940s',
      caption: (
        <>Japanese Canadian girls in tradtional Kimono   
          <br /><br />
          Photo courtesy of Greenwood Museum</>
      ),
    },
    {
      src: labourDay_11,
      alt: 'Labour Day 1940s',
      caption: (
        <>Early parade featuring ladies with kimono
          <br /><br />
          Photo courtesy of Greenwood Museum</>
      ),
    },
    {
      src: labourDay_12,
      alt: 'Labour Day 1940s',
      caption: (
        <>Float: Greenwodd Japanese Catholic Group
          <br /><br />
          Photo courtesy of Greenwood Museum</>
      ),
    },
    {
      src: labourDay_13,
      alt: 'Labour Day 1940s',
      caption: (
        <>Sacred Heart School children marching behind the float of many nations.
          <br /><br />
          Photo courtesy of Greenwood Museum</>
      ),
    },
    {
      src: labourDay_14,
      alt: 'Labour Day 1940s',
      caption: (
        <>Nations of the World
          <br /><br />
          Photo courtesy of Greenwood Museum</>
      ),
    },
    {
      src: labourDay_15,
      alt: 'Labour Day 1940s',
      caption: (
        <>Big crowd enjoying the parade with horses
          <br /><br />
          Photo courtesy of Greenwood Museum</>
      ),
    },
    {
      src: labourDay_16,
      alt: 'Labour Day 1940s',
      caption: (
        <>Sacred Heart School float
          <br /><br />
          Photo courtesy of Francis Nakagawa</>
      ),
    },
    {
      src: labourDay_17,
      alt: 'Labour Day 1940s',
    },
];

const LAOBUR_DAY1950_IMAGES: GalleryImage[] = [
    {
      src: labourDay50_1,
      alt: 'Labour Day 1950s',
      caption: (
        <>Greenwood Labour Day parade in the 1950s.  
          <br /><br />
          Photo courtesy of Miyamoto Photograph of Grand Forks</>
      ),
    },
    {
      src: labourDay50_2,
      alt: 'Labour Day 1950s',
      caption: (
        <>Greenwood Labour Day parade in the 1950s.  
          <br /><br />
          Photo courtesy of Miyamoto Photograph of Grand Forks</>
      ),
    },
    {
      src: labourDay50_3,
      alt: 'Labour Day 1950s',
      caption: (
        <>Greenwood Labour Day parade in the 1950s.  
          <br /><br />
          Photo courtesy of Miyamoto Photograph of Grand Forks</>
      ),
    },
    {
      src: labourDay50_4,
      alt: 'Labour Day 1950s',
      caption: (
        <>Greenwood Labour Day parade in the 1950s.  
          <br /><br />
          Photo courtesy of Miyamoto Photograph of Grand Forks</>
      ),
    },       
    {
      src: labourDay50_5,
      alt: 'Labour Day 1950s',
      caption: (
        <>Greenwood Labour Day parade in the 1950s.  
          <br /><br />
          Photo courtesy of Miyamoto Photograph of Grand Forks</>
      ),
    }, 
    {
      src: labourDay50_6,
      alt: 'Labour Day 1950s',
      caption: (
        <>Greenwood Labour Day parade in the 1950s.  
          <br /><br />
          Photo courtesy of Miyamoto Photograph of Grand Forks</>
      ),
    },
    {
      src: labourDay50_7,
      alt: 'Labour Day 1950s',
      caption: (
        <>Greenwood Labour Day parade in the 1950s.  
          <br /><br />
          Photo courtesy of Miyamoto Photograph of Grand Forks</>
      ),
    },                  
    {
      src: labourDay50_8,
      alt: 'Labour Day 1950s',
      caption: (
        <>Greenwood Labour Day parade in the 1950s.  
          <br /><br />
          Photo courtesy of Miyamoto Photograph of Grand Forks</>
      ),
    },                    
    {
      src: labourDay50_9,
      alt: 'Labour Day 1950s',
      caption: (
        <>Labour Day parade was very popular and the highlight was the fireworks display to end Labour Day celebration.  #8 and #9 Building in the background.   
          <br /><br />
          Photo courtesy of Miyamoto Photograph of Grand Forks</>
      ),
    },       
    {
      src: labourDay50_10,
      alt: 'Labour Day 1950s',
      caption: (
        <>Floats were popular and people spent hours building them.
          <br /><br />
          Photo courtesy of Miyamoto Photograph of Grand Forks</>
      ),
    },        
    {
      src: labourDay50_11,
      alt: 'Labour Day 1950s',
      caption: (
        <>Mrs. Takahashi, daughter Michi, Mrs. Suzuki and friend taking in the parade.
          <br /><br />
          Photo courtesy of Miyamoto Photograph of Grand Forks</>
      ),
    },        
    {
      src: labourDay50_12,
      alt: 'Labour Day 1950s',
      caption: (
        <>Mook’s Cafe ladies preparing and helping Ken and Shirley Mukai to serve hungry customers after the parade.
          <br /><br />
          Photo courtesy of Miyamoto Photograph of Grand Forks</>
      ),
    },               
    {
      src: labourDay50_13,
      alt: 'Labour Day 1950s',
      caption: (
        <>Former Greenwood lnternee Nan Okano returned to participate in the Labour Day parade as a majorette.</>
      ),
    },                         
];


const HISTORICAL1960_IMAGES: GalleryImage[] = [
    {
      src: historical1960_1,
      alt: 'Historical 1960s',
      caption: (
        <>Husband Jim Fukui, former Asahi player is prepared to pull his wife Molly Fukui in the parade. Stan Tanizawa is behind the rickshaw. </>
      ),
    },
    {
      src: historical1960_2,
      alt: 'Historical 1960s',
      caption: (
        <>More local Japanese Canadian dancers strutting down Copper Street. </>
      ),
    },
    {
      src: historical1960_3,
      alt: 'Historical 1960s',
      caption: (
        <>Judo demonstration was a big hit. </>
      ),
    },
    {
      src: historical1960_4,
      alt: 'Historical 1960s',
      caption: (
        <>Arizo Tasaka is pulling 'Geisha' Bob Maeda in a jinrikisha.</>
      ),
    },
    {
      src: historical1960_5,
      alt: 'Historical 1960s',
      caption: (
        <>Summer of 1964: One of the most successful Labour Day celebrations in Greenwood was the NATSU MATSURI or Summer Festival.  The whole community got involved and produced a gala affair.  Watch Mamoru Madokoro’s home movie.  Platform was built by local carpenters for the grand opening.</>
      ),
    },
    {
      src: historical1960_6,
      alt: 'Historical 1960s',
      caption: (
        <>Matsuri dancers marching past Johnny’s Market, Tanizawa Greenwood Bakery and Imai Bros Electric.</>
      ),
    },
    {
      src: historical1960_7,
      alt: 'Labour Day 1964',
    },
    {
      src: historical1960_8,
      alt: 'Greenwood to be Congratulated',
    },
    {
      src: historical1960_9,
      alt: 'Greenwood Parade in Kimomos',
      caption: (
        <>Greenwood Parade in Kimomos</>
      ),
    },
    {
      src: historical1960_10,
      alt: 'Katrina Izumi in an elegant kimono.',
      caption: (
        <>Katrina Izumi in an elegant kimono.</>
      ),
    },
    {
      src: historical1960_11,
      alt: 'Mrs. Izumi the odori instructor following one of the child dancers.',
      caption: (
        <>Mrs. Izumi the odori instructor following one of the child dancers.</>
      ),
    },
    {
      src: historical1960_12,
      alt: 'Parade participants resting and enjoying taking part in Natsu Matsuri',
      caption: (
        <>Parade participants resting and enjoying taking part in Natsu Matsuri</>
      ),
    },
  ];


const SACREDHEART_IMAGES: GalleryImage[] = [
    {
      src: sacredHeart_1,
      alt: 'Sacred Heart Church',
      caption: (
        <>Sacred Heart School or SHS began with Summer School and by October of 1942, classes were in session.  With 364 students, resources were limited, but JCs had education. </>
      ),
    },
    {
      src: sacredHeart_2,
      alt: 'Sacred Heart Church',
      caption: (
        <>The old fire hall was converted to SHS.  Fire escape was added.  Where the truck was stored, that became the multi-purpose room.  Buntaro Nakatsu spear-headed a workforce to build a playing field. </>
      ),
    },
    {
      src: sacredHeart_3,
      alt: 'Sacred Heart Church',
      caption: (
        <>Fr. Katsuno in front of Sacred Heart School. </>
      ),
    },
    {
      src: sacredHeart_4,
      alt: 'Sacred Heart Church',
      caption: (
        <>Sr. Donata and other nuns were teachers. </>
      ),
    },
    {
      src: sacredHeart_5,
      alt: 'Sacred Heart Church',
      caption: (
        <>Sr. Donata and other nuns were teachers. </>
      ),
    },
    {
      src: sacredHeart_6,
      alt: 'Sacred Heart Church',
      caption: (
        <>Fr. Katsuno and SHS students enjoying winter activities. </>
      ),
    },
    {
      src: sacredHeart_7,
      alt: 'Sacred Heart Church',
      caption: (
        <>Early days of Sacred Heart School. </>
      ),
    },
    {
      src: sacredHeart_8,
      alt: 'Sacred Heart Church',
      caption: (
        <>Baptism for young Japanese Canadian Catholic. </>
      ),
    },
    {
      src: sacredHeart_9,
      alt: 'Sacred Heart Church',
      caption: (
        <>New converts in front of the convent </>
      ),
    },
    {
      src: sacredHeart_10,
      alt: 'Sacred Heart Church',
      caption: (
        <>Kindergarten graduation.  Notice classes were larger in the 40’s. </>
      ),
    },
    {
      src: sacredHeart_11,
      alt: 'Sacred Heart Church',
      caption: (
        <>By 1950, the kindergarten class was smaller.  In 1953-54, SHS closed due to dwindling enrolment, but kept the kindergarten class open.  In 1967, the Franciscan Sisters left Greenwood.
          <br /><br />
          Photo courtesy of Yamaguchi family</>
      ),
    },
    {
      src: sacredHeart_17,
      alt: 'Sacred Heart Church',
      caption: (
        <>Franciscans of the Atonement’s contribution to Greenwood was enormous.  </>
      ),
    },
  ];


const SACREDHEART2_IMAGES: GalleryImage[] = [

    {
      src: sacredHeart_12,
      alt: 'Sacred Heart Church',
      caption: (
        <>Baptism in the 50’s.</>
      ),
    },
    {
      src: sacredHeart_14,
      alt: 'Sacred Heart Church',
      caption: (
        <>Picnics were one of the highlights.
          <br /><br />
          Photo courtesy of Yamaguchi family </>
      ),
    },
    {
      src: sacredHeart_15,
      alt: 'Sacred Heart Church',
      caption: (
        <>Another picnic group.
          <br /><br />
          Photo courtesy of Yamaguchi family </>
      ),
    },
    {
      src: sacredHeart_16,
      alt: 'Sacred Heart Church',
      caption: (
        <>Children looked forward to hiking up towards Phoenix and enjoyed the camaraderie.  Notice the nun still wearing heavy clothing even on a warm day </>
      ),
    },
    {
      src: sacredHeart_18,
      alt: 'Sacred Heart Church',
      caption: (
        <>SHS students preparing to ride the float in the Labour Day parade in the 40’s. </>
      ),
    },
];
  
const UNITEDCHURCH_IMAGES: GalleryImage[] = [
    {
      src: unitedChurch_1,
      alt: 'United Church',
      caption: (
        <>CGIT or Canadian Girls in Training was the favourite of Madeleine Bock’s activity.
          <br /><br />
          Photo courtesy of United Church of Canada</>
      ),
    },
    {
      src: unitedChurch_2,
      alt: 'United Church',
      caption: (
        <>Jr. Red Cross picnic at Jewel Lake. Left to right: Joanne Cowdrill, Joan Aldham, Lily Sakamoto, Joan Miura.  Front is May Watanabe and Mitsy Haraga.
          <br /><br />
          Photo courtesy of United Church of Canada</>
      ),
    },
    {
      src: unitedChurch_3,
      alt: 'United Church',
      caption: (
        <>United Church left Grace Namba, Visiting Sobel Loveys and Madeleine Bock
          <br /><br />
          Photo courtesy of United Church of Canada</>
      ),
    },
    {
      src: unitedChurch_4,
      alt: 'United Church',
      caption: (
        <></>
      ),
    },
    {
      src: unitedChurch_5,
      alt: 'United Church',
    },
    {
      src: unitedChurch_6,
      alt: 'United Church',
    },
    {
      src: unitedChurch_7,
      alt: 'Vyvyan Ishiwara graduated from United Church kindergarten in 1945.',
      caption: (
        <>Vyvyan Ishiwara graduated from United Church kindergarten in 1945.</>
      ),
    },
  ];



const SAWMILLS_IMAGES: GalleryImage[] = [
    {
      src: sawmill_1,
      alt: 'Sawmill',
      caption: (
        <>Sawmill and logging were the main industry of Greenwood.  Many Japanese Canadians were employed by various sawmills in town.  Cooke Lumber Ltd, Folvik Mill, Boundary Falls Mill and Sandner’s Box Mill.  There were smaller mills Tedesco and Forshaw.</>
      ),
    },
    {
      src: sawmill_2,
      alt: 'Sawmill',
      caption: (
        <>Sawmill and logging were the main industry of Greenwood.  Many Japanese Canadians were employed by various sawmills in town.  Cooke Lumber Ltd, Folvik Mill, Boundary Falls Mill and Sandner’s Box Mill.  There were smaller mills Tedesco and Forshaw. </>
      ),
    },
    {
      src: sawmill_3,
      alt: 'Sawmill',
      caption: (
        <>Sawmill and logging were the main industry of Greenwood.  Many Japanese Canadians were employed by various sawmills in town.  Cooke Lumber Ltd, Folvik Mill, Boundary Falls Mill and Sandner’s Box Mill.  There were smaller mills Tedesco and Forshaw. </>
      ),
    },
    {
      src: sawmill_4,
      alt: 'Sawmill',
      caption: (
        <>Sawmill and logging were the main industry of Greenwood.  Many Japanese Canadians were employed by various sawmills in town.  Cooke Lumber Ltd, Folvik Mill, Boundary Falls Mill and Sandner’s Box Mill.  There were smaller mills Tedesco and Forshaw. </>
      ),
    },
    {
      src: sawmill_5,
      alt: 'Sawmill',
      caption: (
        <>Sawmill and logging were the main industry of Greenwood.  Many Japanese Canadians were employed by various sawmills in town.  Cooke Lumber Ltd, Folvik Mill, Boundary Falls Mill and Sandner’s Box Mill.  There were smaller mills Tedesco and Forshaw.
          <br /><br />
          Photo courtesy of Jim Taylor</>
      ),
    },
    {
      src: sawmill_6,
      alt: 'Sawmill',
      caption: (
        <>Sawmill and logging were the main industry of Greenwood.  Many Japanese Canadians were employed by various sawmills in town.  Cooke Lumber Ltd, Folvik Mill, Boundary Falls Mill and Sandner’s Box Mill.  There were smaller mills Tedesco and Forshaw.
          <br /><br />
          Photo courtesy of Jim Taylor</> 
      ),
    },
  ];

  
const CEMENTERY_IMAGES: GalleryImage[] = [
    {
      src: cementery_1,
      alt: 'Cementery',
      caption: (
        <>Greenwood Cemetery</>
      ),
    },
    {
      src: cementery_2,
      alt: 'Bob Maeda headstone in Greenwood Cemetery',
      caption: (
        <>Bob Maeda</>
      ),
    },
    {
      src: cementery_3,
      alt: 'Joseph Maeda headstone in Greenwood Cemetery',
      caption: (
        <>Joseph Maeda</>
      ),
    },
    {
      src: cementery_4,
      alt: 'Mary Masu Hayashi headstone in Greenwood Cemetery',
      caption: (
        <>Mary Masu Hayashi</>
      ),
    },
    {
      src: cementery_5,
      alt: 'Koto Watanabe headstone in Greenwood Cemetery',
      caption: (
        <>Koto Watanabe owned the Cherry Shoppe Beauty Salon in Greenwood.</>
      ),
    },
    {
      src: cementery_6,
      alt: 'Yonesaburo Kuroda headstone in Greenwood Cemetery',
      caption: (
        <>Yonesaburo Kuroda is the only WWI JC vet buried in Greenwood.  He had no next of kin in Canada so local Legion had a service for him.</>
      ),
    },
    {
      src: cementery_7,
      alt: 'Sadako Matsuba headstone in Greenwood Cemetery',
      caption: (
        <>Sadako Matsuba</>
      ),
    },
    {
      src: cementery_8,
      alt: 'Chiyozo Ando headstone in Greenwood Cemetery',
      caption: (
        <>Chiyozo Ando was from Salt Spring Island.</>
      ),
    },
  ];

  
  
const SPORTS_IMAGES: GalleryImage[] = [
    {
      src: sports_1,
      alt: 'Early Hockey',
      caption: (
        <>Early hockey teams in the 40's.  There were three teams, Bruins, Tigers and Hepcats.  Bruins won the cup.  The arena was located next(south) to Nikkei Legacy Park. 
          <br /><br />
          Photo courtesy of Greenwood Museum</> 
      ),
    },
    {
      src: sports_2,
      alt: 'Early Hockey',
      caption: (
        <>Men's team the Greenwood Dynamiters in the late 50’s
          <br /><br />
          Photo courtesy of Vince Hall</> 
      ),
    },
    {
      src: sports_3,
      alt: 'Early Hockey',
      caption: (
        <>Sacred Heart School had a hockey team in the 40’s.  Fr. Damien Sato and Fr. Peter Baptist Katsuno were coaches. 
          <br /><br />
          Photo courtesy of Francis Nakagawa</> 
      ),
    },
    {
      src: sports_4,
      alt: 'Greenwood Sports Arena',
      caption: (
        <>Greenwood Sports Arena was an indoor natural ice rink.  Public ice skating, Snow Carnival, broomball and hockey games were played in the winter.  basketball was played when the ice melted.  Makeshift boards were laid.  During the game, coaches carried a hammer!  When a nail popped up, they stopped the game to hammer it back in.</> 
      ),
    },
    {
      src: sports_5,
      alt: 'athletic support',
      caption: (
        <>This athletic support was owned by Stephen Tasaka. It was called a “nut cup” as well.  In 1957, he decided to try out in goal.  During practice, pucks were directed towards the cup by cheeky teammates.  Dents are evident.</> 
      ),
    },
    {
      src: sports_6,
      alt: 'Softball Game',
      caption: (
        <>Christina Lake and Greenwood Japanese Canadian teams played a softball game in the 1943 Labour Day celebration. It was featured in the local news for JC contribution as part of the local festivities.  This field was located between Silver and Gold Street.  Present day Canco would be to the right.</> 
      ),
    },
    {
      src: sports_7,
      alt: 'Babe Ruth Baseball League ',
      caption: (
        <>This was the first year of Babe Ruth Baseball League in 1960.  Grand Forks had three teams, Cubs, Braves and Tigers.  Christina Lake Lakers made it a five-team league.
          <br /><br />
          Photo courtesy of Cynthia Wallace Price.</> 
      ),
    },
    {
      src: sports_8,
      alt: 'Judo in Greenwood',
      caption: (
        <>Judo was a late starter in Greenwood.  Yosh Mitsui who was a kendo master was also a black belt in judo.  John Huntley from Grand Forks introduced judo in Greenwood initially and Yosh took over the Greenwood club.  At first, canvas mat was used at the old Sacred Heart School.  Then judo mats were added when the club moved to McArthur Centre where the Kettle River Art Club is located.</> 
      ),
    },
    {
      src: sports_9,
      alt: 'Hockey in Greenwood',
      caption: (
        <>This is one of the earliest hockey teams in Greenwood when the Japanese Canadians arrived.  Yuki Onizuka the goalie chose to go to Toronto in 1946 and started NHL, the Nisei Hockey League! </> 
      ),
    },
    {
      src: sports_10,
      alt: 'Early Greenwood hockey teams',
      caption: (
        <>Hiro Mukai, Eugene Fujisawa and Roland Fritz showing off their new jerseys. </> 
      ),
    },
    {
      src: sports_11,
      alt: 'Early Greenwood hockey teams',
      caption: (
        <>This is one of the three teams formed, possibly the Tigers team.</> 
      ),
    },
    {
      src: sports_12,
      alt: 'Early Greenwood hockey teams',
      caption: (
        <>Hepcats Hockey Team<br /><br />Early Greenwood hockey teams during the internment years.  Mayor McArthur Sr opened the ice arena to provide healthy, positive activities for the younger people.  </> 
      ),
    },
  ];
  
  
const SPORTS2_IMAGES: GalleryImage[] = [
    {
      src: sports_13,
      alt: 'Early Hockey',
      caption: (
        <>1951 hockey
        <br /><br />Photo courtesy of Ichio Miki</> 
      ),
    },
    {
      src: sports_14,
      alt: 'Early Hockey',
      caption: (
        <>1951 high school team travelled to Kamloops to participate in a hockey tournament</> 
      ),
    },
    {
      src: sports_15,
      alt: 'Early Hockey',
      caption: (
        <>Tigers Hockey Team</> 
      ),
    },
    {
      src: sports_16,
      alt: 'Greenwood Monarchs Hockey Team',
      caption: (
        <>Postwar Greenwood Monarchs hockey teams during the early 50's.</> 
      ),
    },
    {
      src: sports_17,
      alt: 'Greenwood Monarchs Hockey Team',
      caption: (
        <>Postwar Greenwood Monarchs hockey teams during the early 50's.</> 
      ),
    },
    {
      src: sports_18,
      alt: 'Greenwood Monarchs Hockey Team',
      caption: (
        <>Postwar Greenwood Monarchs hockey teams during the early 50's.</> 
      ),
    },
    {
      src: sports_19,
      alt: 'Greenwood Hawks Hockey Team',
      caption: (
        <>Greenwood Museum hockey history display of the Dynamiters jacket.</> 
      ),
    },
    {
      src: sports_21,
      alt: 'Greenwood Hawks Hockey Team',
      caption: (
        <>This was one of the later teams in the early 60's.  They were called the Greenwood Hawks.</> 
      ),
    },
    {
      src: sports_22,
      alt: 'Greenwood Museum featured Hockey History',
      caption: (
        <>Greenwood Museum featured Hockey History one year and many hockey memorabilia were displayed.</> 
      ),
    },
    {
      src: sports_23,
      alt: 'Greenwood Museum featured Hockey History',
      caption: (
        <>Greenwood hockey had a long history being a feeder team along with Grand Forks and Phoenix for the Stanley Cup Vancouver Millionaires in 1915.</> 
      ),
    },
    {
      src: sports_24,
      alt: 'Greenwood Museum featured Hockey History',
      caption: (
        <>Beginning 1942 Japanese Canadians played a prominent role up to the 1960’s.</> 
      ),
    },
    {
      src: sports_26,
      alt: 'Phoenix team',
      caption: (
        <>1911: Though not Nikkei, the Phoenix team won three championship to qualify for the Stanley Cup, but was late applying.</> 
      ),
    },
  ];

  
  
const SPORTS3_IMAGES: GalleryImage[] = [
    {
      src: sports_27,
      alt: 'Old hockey photos with names to faces',
      caption: (
        <>Old hockey photos with names to faces.  If you recognize anyone with (?), please let us know.</> 
      ),
    },
    {
      src: sports_28,
      alt: 'Old hockey photos with names to faces',
      caption: (
        <>Old hockey photos with names to faces.  If you recognize anyone with (?), please let us know.</> 
      ),
    },
    {
      src: sports_29,
      alt: 'Old hockey photos with names to faces',
      caption: (
        <>Old hockey photos with names to faces.  If you recognize anyone with (?), please let us know.</> 
      ),
    },
    {
      src: sports_30,
      alt: 'Old hockey photos with names to faces',
      caption: (
        <>Old hockey photos with names to faces.  If you recognize anyone with (?), please let us know.</> 
      ),
    },
    {
      src: sports_31,
      alt: 'Nisei Curling Club Bonspiel February 25th, 1968 ',
      caption: (
        <>This was the first year of Nisei Curling Club Bonspiel February 25th, 1968 held in Greenwood.<br/>Inaugural winner of “A”:  Sammy Murao, Susy Yamamoto, Gus Ishida and Toru Oye.</> 
      ),
    },
    {
      src: sports_32,
      alt: 'Nisei Curling Club Bonspiel February 25th, 1968 ',
      caption: (
        <>This was the first year of Nisei Curling Club Bonspiel February 25th, 1968 held in Greenwood.<br/>Winner of “B”:  Nobby Hashimoto, Jack Takahashi, Matsy Oye and Ben Yamamura.</> 
      ),
    },
    
    {
      src: sports_25,
      alt: 'First High School Hockey Jersey',
      caption: (
        <>This was the first high school hockey jersey designed by Stephen Tasaka circa 1957.  <br /><br />These jerseys are in the museum archives.</> 
      ),
    },
    {
      src: sports_33,
      alt: 'Sacred Heart School team jersey.  This jersey is old since the school closed in 1954.',
      caption: (
        <>Sacred Heart School team jersey.  This jersey is old since the school closed in 1954. <br /><br />These jerseys are in the museum archives.</> 
      ),
    },
    {
      src: sports_34,
      alt: 'Dynamiters jersey was prominent in the late 50’s.  Prior to that, the team was called the Monarchs in the early to mid-50’s.',
      caption: (
        <>Dynamiters jersey was prominent in the late 50’s.  Prior to that, the team was called the Monarchs in the early to mid-50’s. <br /><br />These jerseys are in the museum archives.</> 
      ),
    },
    {
      src: sports_35,
      alt: 'Greenwood Hawks in the 1970s.',
      caption: (
        <>Greenwood Hawks in the 1970s.<br /><br />These jerseys are in the museum archives.</> 
      ),
    },
  ];
    
const ACTIVELIFE_IMAGES: GalleryImage[] = [
    {
      src: active_life_1,
      alt: 'Active Life',
      caption: (
        <>Academy of Domestic Arts was one of the first activity for the ladies who wanted to learn the skills of sewing.  This 1947 photo shows local ladies as members
          <br /><br />
          Photo courtesy of Greenwood Museum</> 
      ),
    },
    {
      src: active_life_2,
      alt: 'Academy of Domestic Arts',
      caption: (
        <>Mrs. Kurisu, Mrs. Tamoto and Mrs. Ooka started the Academy of Domestic Arts probably in 1943.  This is 1945 when the war ended. In 1946, some of these members moved east of the Rockies or to Japan.</> 
      ),
    },
    {
      src: active_life_3,
      alt: 'Pool Hall',
      caption: (
        <>Playing pool was another popular activity.  This building once housed the Academy of Domestic Arts.  This 1947 photo also had Arizo Tasaka cutting Tadao Yoshida’s hair in the background.</> 
      ),
    },
    {
      src: active_life_4,
      alt: 'Hiking and picnicking',
      caption: (
        <>Hiking and picnicking to the smelter was another pastime for the JCs in the 40’s.</> 
      ),
    },
    {
      src: active_life_5,
      alt: 'Katana kiri',
      caption: (
        <>Katana kiri was very popular for the boys.  This is SHS but most of the time it was played behind #5 Building.</> 
      ),
    },
    {
      src: active_life_6,
      alt: 'Maypole Dance',
      caption: (
        <>Maypole Dance was performed at May Day celebration.</> 
      ),
    },
    {
      src: active_life_7,
      alt: 'Boy Scouts and Cub Scouts',
      caption: (
        <>Boy Scouts and Cubs was held above Jewel Theatre at the old Hunter-Kendrick Building.  Greenwood Museum now stands where the scouts congregated.
          <br /><br />
          Photo courtesy of Greenwood Museum</> 
      ),
    },
    {
      src: active_life_8,
      alt: 'Crowning of May Day Queen',
      caption: (
        <>Crowning of May Day Queen was another exciting time for the girls.  Dorothy Otani was crowned May Queen.</> 
      ),
    },
    {
      src: active_life_8a,
      alt: 'Crowning of May Day Queen'
    },
    {
      src: active_life_8b,
      alt: 'Crowning of May Day Queen'
    },
    {
      src: active_life_9,
      alt: 'Shigin in the 50\'s',
      caption: (
        <>Shigin in the 50's was very popular with the adults.
          <br /><br />
          Photo courtesy of Greenwood Museum</> 
      ),
    },
    {
      src: active_life_10,
      alt: 'Embroidery club',
      caption: (
        <>Embroidery club was also another activity for the ladies.</> 
      ),
    },
    {
      src: active_life_11,
      alt: 'Odori or Japanese dance',
      caption: (
        <>Odori or Japanese dance was a cultural activity enjoyed by young ladies.  Monica Tasaka, Catherine Tanaka and Maryann Uyede performing at SHS.</> 
      ),
    },
    {
      src: active_life_12,
      alt: 'Crowning of the Snow Queen',
      caption: (
        <>Crowning of the Snow Queen in 1945.  JoAnne Cowdrill is passing the crown to Maryann Miyagishima.  It was a significant year since the war ended.  JoAnne gave a heartfelt speech.  Nancy Asahina, Esther Kanda and Mayor McArthur Sr are in the background.</> 
      ),
    },
    {
      src: active_life_13,
      alt: 'Crowning of the Snow Queen',
      caption: (
        <>Greenwood had ice carnival where the spotlight was the crowning of Snow Queen.  Here, Joan Aldham was queen and Lorraine Miyagishima was an attendant.</> 
      ),
    },
  ];

     
const ACTIVELIFE2_IMAGES: GalleryImage[] = [
    {
      src: active_life_14,
      alt: 'Sleigh Riding',
      caption: (
        <>The first photo of kids sleigh-riding. <br /><br />
          Photo courtesy of George Yamaguchi.</> 
      ),
    },
    {
      src: active_life_15,
      alt: 'Greenwood Hospital',
      caption: (
        <>Greenwood Hospital was very busy with babies being born in the 40’s
          <br /><br />
          Photo courtesy of Greenwood Museum</> 
      ),
    },
    {
      src: active_life_16,
      alt: 'Jacks',
      caption: (
        <>Jacks was a very popular pastime for both boys and girls.</> 
      ),
    },
    {
      src: active_life_17,
      alt: 'Riding the inner tube',
      caption: (
        <>Riding the inner tube down Boundary Creek was fun!  Jerry, Chuck Tasaka and Dennis Hamaguchi.  The boxmill burner provided warmth after swimming in the icy cold creek.</> 
      ),
    },
    {
      src: active_life_18,
      alt: 'Swimming in Boundary Creek',
      caption: (
        <>Great summer holiday activity.  This is First Bridge, now Louisa Bridge.  However, children had swimming holes at Second and Steel Bridge.  Kids built dams to raise the water level.</> 
      ),
    },
    {
      src: active_life_19,
      alt: 'Pick up Sticks',
      caption: (
        <>These were great indoor activities.  Pick up Sticks needed focus, steady hands and patience.</> 
      ),
    },
    {
      src: active_life_20,
      alt: 'Jacks and Tiddly Winks',
      caption: (
        <>These were great indoor activities.  Jacks needed agility and quick reflexes.  Tiddly Winks took skill and concentration.</> 
      ),
    },
    {
      src: active_life_21,
      alt: 'Greenwood Park Pond',
      caption: (
        <>Pro Rec tumbling club was a great activity to improve agility and strength.</> 
      ),
    },
    {
      src: active_life_22,
      alt: 'Pro Rec tumbling club',
      caption: (
        <>Greenwood Park had a large pond where a raft was built for children to explore the other end of the pond.</> 
      ),
    },
    {
      src: active_life_23,
      alt: 'Pro Rec tumbling club',
      caption: (
        <>City of Greenwood was a natural adventure playground.</> 
      ),
    },
    {
      src: active_life_24,
      alt: 'Haiku Club in Greenwood',
      caption: (
        <>Another hobby for the adults was the Haiku Club in Greenwood with sensei Mr. Komazo Sano and student Katsuyoshi Morita.  Students used pen names.  JP Antonio and Jacqueline Pearce published a book on Haiku in the internment camps.</> 
      ),
    },
    {
      src: active_life_25,
      alt: 'Haiku Club in Greenwood',
      caption: (
        <>Another hobby for the adults was the Haiku Club in Greenwood with sensei Mr. Komazo Sano and student Katsuyoshi Morita.  Students used pen names.  JP Antonio and Jacqueline Pearce published a book on Haiku in the internment camps.</> 
      ),
    },
  ];

// ── Carousel ────────────────────────────────────────────────────────────────

interface CarouselProps {
  images: GalleryImage[];
  title: string;
}

const Carousel: React.FC<CarouselProps> = ({ images, title }) => {
  const [activeIndex, setActiveIndex] = useState<number>(0);

  const goPrev = useCallback(() => {
    setActiveIndex(prev => (prev - 1 + images.length) % images.length);
  }, [images.length]);

  const goNext = useCallback(() => {
    setActiveIndex(prev => (prev + 1) % images.length);
  }, [images.length]);

  const openInNewTab = useCallback(() => {
    window.open(images[activeIndex].src, '_blank', 'noopener,noreferrer');
  }, [activeIndex, images]);

  const activeCaption = images[activeIndex].caption;

  return (
    <section className="gallery-section">
      <h1 className="gallery-title">{title}</h1>
      <div className="gallery-carousel" aria-label="Photo gallery carousel">
        <div className="gallery-track">
          {images.map(({ src, alt }, i) => (
            <img
              key={i}
              src={src}
              alt={alt}
              className={`gallery-slide${i === activeIndex ? ' gallery-slide--active' : ''}`}
              draggable={false}
            />
          ))}

          {activeCaption && (
            <div className="gallery-caption" aria-live="polite">
              {activeCaption}
            </div>
          )}

          <button
            className="gallery-arrow gallery-arrow--prev"
            onClick={goPrev}
            aria-label="Previous image"
          >
            &#8249;
          </button>
          <button
            className="gallery-arrow gallery-arrow--next"
            onClick={goNext}
            aria-label="Next image"
          >
            &#8250;
          </button>

          <button
            className="gallery-open-btn"
            onClick={openInNewTab}
            aria-label="Open image in new tab"
            title="Open in new tab"
          >
            &#x2197;
          </button>

          <div className="hero-dots" role="tablist" aria-label="Gallery navigation">
            {images.map((_, i) => (
              <button
                key={i}
                role="tab"
                aria-selected={i === activeIndex}
                aria-label={`Go to photo ${i + 1}`}
                className={`hero-dot${i === activeIndex ? ' hero-dot--active' : ''}`}
                onClick={() => setActiveIndex(i)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const SearchIcon: React.FC = () => (
  <svg
    className="search-icon"
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
  >
    <circle
      cx="10.5"
      cy="10.5"
      r="6.5"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <line
      x1="15.5"
      y1="15.5"
      x2="21"
      y2="21"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    />
  </svg>
);

// ── GalleryPage ─────────────────────────────────────────────────────────────

type GalleryFilter = 'all' | 'nikkei' | 'places' | 'internment' | 'community' | 'restoration' | 'ohairi' | 'culture' | 'greenwood' ;

const PRIMARY_FILTER_BUTTONS: { key: GalleryFilter; label: string }[] = [
  { key: 'all',        label: 'All' },
  { key: 'nikkei',     label: 'Nikkei Legacy Park' },
  { key: 'restoration', label: 'Restoration' },
  { key: 'ohairi',     label: 'Ohairi Park' },
  { key: 'culture',     label: 'Nikkei Culture' },
  { key: 'greenwood',   label: 'Greenwood' },
];

const ARCHIVAL_FILTER_BUTTONS: { key: GalleryFilter; label: string }[] = [
  { key: 'places',     label: 'Places' },
  { key: 'internment', label: 'Internment' },
  { key: 'community',  label: 'Community Life' },
];

const GalleryPage: React.FC = () => {
  const [filter, setFilter] = useState<GalleryFilter>('all');
  const [query, setQuery] = useState('');

  const q = query.trim().toLowerCase();
  const matchesQuery = (title: string) => q === '' || title.toLowerCase().includes(q);

  const ALL_CAROUSELS: { filterKey: GalleryFilter; title: string }[] = [
    { filterKey: 'nikkei', title: 'Autumn in the Park: September 2026' },
    { filterKey: 'nikkei', title: 'Summertime in the Park: July 2026' },
    { filterKey: 'nikkei', title: 'Springtime in the Park: June 2026' },
    { filterKey: 'nikkei', title: 'Springtime in the Park: May 2026' },
    { filterKey: 'nikkei', title: 'Nikkei Legacy Park' },
    { filterKey: 'nikkei', title: 'Nikkei Legacy Park Panels' },
    { filterKey: 'nikkei', title: 'Nikkei Legacy Park Tribute Plaques: Gallery 1' },
    { filterKey: 'nikkei', title: 'Nikkei Legacy Park Tribute Plaques: Gallery 2' },
    { filterKey: 'nikkei', title: 'Thank You Donors: Gallery 1' },
    { filterKey: 'nikkei', title: 'Thank You Donors: Gallery 2' },
    { filterKey: 'nikkei', title: 'Recent Donors: 2026' },
    // { filterKey: 'nikkei', title: 'Thank You Donors: Gallery 3' },
    // { filterKey: 'nikkei', title: 'Thank You Donors: Gallery 4' },
    { filterKey: 'nikkei', title: 'Grand Opening: July 20, 2025' },
    { filterKey: 'nikkei', title: 'Japanese Canadian Signage Unveiling: 2018' },
    { filterKey: 'nikkei', title: 'Visitors to Nikkei Legacy Park: Gallery 1' },
    { filterKey: 'nikkei', title: 'Visitors to Nikkei Legacy Park: Gallery 2' },
    { filterKey: 'nikkei', title: 'Visitors to Nikkei Legacy Park: Gallery 3' },
    { filterKey: 'nikkei', title: 'Visitors to Nikkei Legacy Park: Gallery 4' },
    { filterKey: 'restoration', title: 'Restoration and Renovation: 2016-2018' },
    { filterKey: 'restoration', title: 'Japanese Rock Garden Landscaping' },
    { filterKey: 'ohairi', title: 'A Look Back: Ohairi Park (Pre-2014)' },
    { filterKey: 'culture', title: 'Nikkei Comfort Food' },
    { filterKey: 'greenwood', title: '80th Anniversary of the JC Internment: 2022' },
    { filterKey: 'greenwood', title: 'Snow Falling on Cedars Movie: Gallery 1' },
    { filterKey: 'greenwood', title: 'Snow Falling on Cedars Movie: Gallery 2' },
    { filterKey: 'greenwood', title: '1962 & 1963 High School Reunion in Greenwood 2026' },
    // { filterKey: 'greenwood', title: '1966 High School Reunion in Greenwood' },
    { filterKey: 'greenwood', title: 'Visit Greenwood Museum: Gallery 1' },
    { filterKey: 'greenwood', title: 'Visit Greenwood Museum: Gallery 2' },
    { filterKey: 'greenwood', title: 'Kariya Family' },
    { filterKey: 'places', title: '1943 Japanese Canadian Housing' },
    { filterKey: 'places', title: 'Historical Buildings: Gallery 1' },
    { filterKey: 'places', title: 'Historical Buildings: Gallery 2' },
    { filterKey: 'places', title: 'Historical Locations' },
    { filterKey: 'places', title: 'Sawmill & Logging Industry in Greenwood' },
    { filterKey: 'places', title: 'Greenwood Cemetery' },
    { filterKey: 'internment', title: 'Arrival of Japanese Canadians to Greenwood: 1942' },
    { filterKey: 'internment', title: 'Historical Photos' },
    { filterKey: 'internment', title: 'Early Internees 1942-45: Gallery 1' },
    { filterKey: 'internment', title: 'Early Internees 1942-45: Gallery 2' },
    { filterKey: 'internment', title: 'Greenwood Kozo' },
    { filterKey: 'internment', title: 'Memoirs of the Internment' },
    { filterKey: 'community', title: 'Sacred Heart School Life: Gallery 1' },
    { filterKey: 'community', title: 'Sacred Heart School Life: Gallery 2' },
    { filterKey: 'community', title: 'United Church' },
    { filterKey: 'community', title: 'Labour Day Parades 1940s' },
    { filterKey: 'community', title: 'Labour Day Parades 1950s' },
    { filterKey: 'community', title: 'Natsu Matsuri - Summer Festival 1964' },
    { filterKey: 'community', title: 'Sports: Gallery 1' },
    { filterKey: 'community', title: 'Sports: Gallery 2' },
    { filterKey: 'community', title: 'Sports: Gallery 3' },
    { filterKey: 'community', title: 'Active Life in Greenwood: Gallery 1' },
    { filterKey: 'community', title: 'Active Life in Greenwood: Gallery 2' },
  ];

  const hasVisibleResults = ALL_CAROUSELS.some(
    ({ filterKey, title }) =>
      (filter === 'all' || filter === filterKey) && matchesQuery(title)
  );

  return (
    <main className="gallery-page">

      <h1 className="gallery-page-title">Photo Galleries</h1>

      {/* ── Filter buttons ── */}
      <div className="gallery-filter-wrapper">
        {PRIMARY_FILTER_BUTTONS.map(({ key, label }) => (
          <button
            key={key}
            className={`gallery-filter-btn${filter === key || filter === 'all' ? ' gallery-filter-btn--active' : ''}`}
            onClick={() => setFilter(key)}
          >
            {label}
          </button>
        ))}
      </div>

      <h2 className="gallery-filter-section-label">Archival Photos</h2>

      <div className="gallery-filter-wrapper">
        {ARCHIVAL_FILTER_BUTTONS.map(({ key, label }) => (
          <button
            key={key}
            className={`gallery-filter-btn${filter === key || filter === 'all' ? ' gallery-filter-btn--active' : ''}`}
            onClick={() => setFilter(key)}
          >
            {label}
          </button>
        ))}
      </div>

      {/* ── Search bar ── */}
      <div className="articles-search-wrapper">
        <label htmlFor="gallery-search" className="sr-only">Search galleries</label>
        <div className="articles-search-box">
          <SearchIcon />
          <input
            id="gallery-search"
            type="search"
            className="articles-search-input"
            placeholder="Search gallery titles…"
            value={query}
            onChange={e => setQuery(e.target.value)}
          />
          {query && (
            <button
              className="articles-search-clear"
              onClick={() => setQuery('')}
              aria-label="Clear search"
            >
              &#x2715;
            </button>
          )}
        </div>
      </div>

      {(filter === 'all' || filter === 'nikkei') && (
        <>
          {matchesQuery('Autumn in the Park: September 2026') && <Carousel images={SEPT2026_IMAGES}  title="Autumn in the Park: September 2026" />}
          {matchesQuery('Summertime in the Park: July 2026') && <Carousel images={JULY2026_IMAGES}  title="Summertime in the Park: July 2026" />}
          {matchesQuery('Springtime in the Park: June 2026') && <Carousel images={JUNE_IMAGES}  title="Springtime in the Park: June 2026" />}
          {matchesQuery('Springtime in the Park: May 2026') && <Carousel images={MAY_IMAGES}   title="Springtime in the Park: May 2026" />}
          {matchesQuery('Nikkei Legacy Park') && <Carousel images={NIKKEIPARK_IMAGES} title="Nikkei Legacy Park" />}
          {matchesQuery('Nikkei Legacy Park Panels') && <Carousel images={PANEL_IMAGES} title="Nikkei Legacy Park Panels" />}
          {matchesQuery('Nikkei Legacy Park Tribute Plaques: Gallery 1') && <Carousel images={TRIBUTE_IMAGES} title="Nikkei Legacy Park Tribute Plaques: Gallery 1" />}
          {matchesQuery('Nikkei Legacy Park Tribute Plaques: Gallery 2') && <Carousel images={TRIBUTE2_IMAGES} title="Nikkei Legacy Park Tribute Plaques: Gallery 2" />}
          {matchesQuery('Thank You Donors: Gallery 1') && <Carousel images={DONORS_IMAGES} title="Thank You Donors: Gallery 1" />}
          {matchesQuery('Thank You Donors: Gallery 2') && <Carousel images={DONORS2_IMAGES} title="Thank You Donors: Gallery 2" />}
          {matchesQuery('Recent Donors: 2026') && <Carousel images={DONORS3_IMAGES} title="Recent Donors: 2026" />}
          {/* {matchesQuery('Thank You Donors: Gallery 3') && <Carousel images={DONORS3_IMAGES} title="Thank You Donors: Gallery 3" />}
          {matchesQuery('Thank You Donors: Gallery 4') && <Carousel images={DONORS4_IMAGES} title="Thank You Donors: Gallery 4" />} */}
          {matchesQuery('Grand Opening: July 20, 2025') && <Carousel images={OPENING_IMAGES}   title="Grand Opening: July 20, 2025" />}
          {matchesQuery('Japanese Canadian Signage Unveiling: 2018') && <Carousel images={UNVEILING_IMAGES}   title="Japanese Canadian Signage Unveiling: 2018" />}
          {matchesQuery('Visitors to Nikkei Legacy Park: Gallery 1') && <Carousel images={VISITORS_IMAGES}   title="Visitors to Nikkei Legacy Park: Gallery 1" />}
          {matchesQuery('Visitors to Nikkei Legacy Park: Gallery 2') && <Carousel images={VISITORS2_IMAGES}   title="Visitors to Nikkei Legacy Park: Gallery 2" />}
          {matchesQuery('Visitors to Nikkei Legacy Park: Gallery 3') && <Carousel images={VISITORS3_IMAGES}   title="Visitors to Nikkei Legacy Park: Gallery 3" />}
          {matchesQuery('Visitors to Nikkei Legacy Park: Gallery 4') && <Carousel images={VISITORS4_IMAGES}   title="Visitors to Nikkei Legacy Park: Gallery 4" />}
        </>
      )}

      {(filter === 'all' || filter === 'restoration') && (
        <>
        {matchesQuery('Restoration and Renovation: 2016-2018') && <Carousel images={RESTORATION_IMAGES} title="Restoration and Renovation: 2016-2018" />}
        {matchesQuery('Japanese Rock Garden Landscaping') && <Carousel images={LANDSCAPING_IMAGES} title="Japanese Rock Garden Landscaping" />}
        </>
      )}
      {(filter === 'all' || filter === 'ohairi') && (
        matchesQuery('A Look Back: Ohairi Park (Pre-2014)') && <Carousel images={MISC_IMAGES} title="A Look Back: Ohairi Park (Pre-2014)" />
      )}
      {(filter === 'all' || filter === 'culture') && (
        <>
          {matchesQuery('Nikkei Comfort Foods') && (
            <>
              <Carousel images={FOOD_IMAGES} title="Nikkei Comfort Foods" />
              <p className="gallery-section-link">
                Featured article:{' '}
                
                  <a href="https://discovernikkei.org/en/journal/2022/9/4/comfort-food/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Canadian Nikkei Comfort Food by Chuck Tasaka
                </a>
              </p>
            </>
          )}
        </>
      )}
      
      {(filter === 'all' || filter === 'greenwood') && (
        <>
          {matchesQuery('80th Anniversary of the Japanese Canadian Internment: 2022') && (
            <>
              <Carousel images={GREENWOOD_IMAGES} title="80th Anniversary of the Japanese Canadian Internment: 2022" />
              <p className="gallery-section-link">
                Featured article:{' '}
                
                  <a href="https://discovernikkei.org/en/journal/2022/8/12/greenwood-80th-anniversary/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Greenwood's 80th Anniversary Commemoration by Chuck Tasaka
                </a>
              </p>
            </>
          )}
          {matchesQuery('Snow Falling on Cedars Movie: Gallery 1') && (
            <Carousel images={SNOW_FALLING_IMAGES} title="Snow Falling on Cedars Movie: Gallery 1" />
          )}
          {matchesQuery('Snow Falling on Cedars Movie: Gallery 2') && (
            <Carousel images={SNOW_FALLING2_IMAGES} title="Snow Falling on Cedars Movie: Gallery 2" />
          )}
          {matchesQuery('1962 & 1963 High School Reunion in Greenwood 2026') && (
            <Carousel images={REUNION_IMAGES} title="1962 & 1963 High School Reunion in Greenwood 2026" />
          )}
          {/* {matchesQuery('1966 High School Reunion in Greenwood') && (
            <Carousel images={REUNION2_IMAGES} title="1966 High School Reunion in Greenwood" />
          )} */}
          {matchesQuery('Visit Greenwood Museum: Gallery 1') && (
            <Carousel images={MUSEUM_IMAGES} title="Visit Greenwood Museum: Gallery 1" />
          )}
          {matchesQuery('Visit Greenwood Museum: Gallery 2') && (
            <Carousel images={MUSEUM2_IMAGES} title="Visit Greenwood Museum: Gallery 2" />
          )}
          {matchesQuery('Kariya Family') && (
            <Carousel images={KARIYA_IMAGES} title="Kariya Family" />
          )}
        </>
      )}
      {(filter === 'all' || filter === 'places') && (
        <>
          {matchesQuery('1943 Japanese Canadian Housing') && <Carousel images={HOUSING_IMAGES} title="1943 Japanese Canadian Housing" />}
          {matchesQuery('Historical Buildings: Gallery 1') && <Carousel images={BUILDING_IMAGES}   title="Historical Buildings: Gallery 1" />}
          {matchesQuery('Historical Buildings: Gallery 2') && <Carousel images={BUILDING2_IMAGES}   title="Historical Buildings: Gallery 2" />}
          {matchesQuery('Historical Locations') && <Carousel images={LOCATIONS_IMAGES}   title="Historical Locations" />}
          {matchesQuery('Sawmill & Logging Industry in Greenwood') && <Carousel images={SAWMILLS_IMAGES} title="Sawmill & Logging Industry in Greenwood" />}
          {matchesQuery('Greenwood Cemetery') && <Carousel images={CEMENTERY_IMAGES} title="Greenwood Cemetery" />}
        </>
      )}
      {(filter === 'all' || filter === 'internment') && (
        <>
          {matchesQuery('Arrival of Japanese Canadians to Greenwood: 1942') && <Carousel images={BW_IMAGES_2} title="Arrival of Japanese Canadians to Greenwood: 1942" />}
          {matchesQuery('Train Station Farewell') && <Carousel images={FAREWELL_IMAGES} title="Train Station Farewell" />}
          {matchesQuery('Historical Photos') && <Carousel images={BW_IMAGES}   title="Historical Photos" />}
          {matchesQuery('Early Internees 1942-45: Gallery 1') && <Carousel images={INTERNEES_IMAGES} title="Early Internees 1942-45: Gallery 1" />}
          {matchesQuery('Early Internees 1942-45: Gallery 2') && <Carousel images={INTERNEES2_IMAGES} title="Early Internees 1942-45: Gallery 2" />}
          {matchesQuery('Greenwood Kozo') && <Carousel images={KOZO_IMAGES} title="Greenwood Kozo" />}
          {matchesQuery('Memoirs of the Internment') && (
            <>
              <Carousel images={MEMOIRS_IMAGES} title="Memoirs of the Internment" />
              <p className="gallery-section-link">
                Featured article:{' '}
                
                 <a href="/pdf/TsuneoMiki.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Tsuneo's memoirs of Greenwood and his older brother Ichio Miki
                </a>
              </p>
            </>
          )}
        </>
      )}
      {(filter === 'all' || filter === 'community') && (
        <>
          {matchesQuery('Sacred Heart School Life: Gallery 1') && <Carousel images={SACREDHEART_IMAGES} title="Sacred Heart School Life: Gallery 1" />}
          {matchesQuery('Sacred Heart School Life: Gallery 2') && <Carousel images={SACREDHEART2_IMAGES} title="Sacred Heart School Life: Gallery 2" />}
          {matchesQuery('United Church') && <Carousel images={UNITEDCHURCH_IMAGES} title="United Church" />}
          {matchesQuery('Labour Day Parades 1940s') && <Carousel images={LAOBUR_DAY_IMAGES} title="Labour Day Parades 1940s" />}
          {matchesQuery('Labour Day Parades 1950s') && <Carousel images={LAOBUR_DAY1950_IMAGES} title="Labour Day Parades 1950s" />}
          {matchesQuery('Natsu Matsuri - Summer Festival 1964') && <Carousel images={HISTORICAL1960_IMAGES} title="Natsu Matsuri - Summer Festival 1964" />}
          {matchesQuery('Sports: Gallery 1') && <Carousel images={SPORTS_IMAGES} title="Sports: Gallery 1" />}
          {matchesQuery('Sports: Gallery 2') && <Carousel images={SPORTS2_IMAGES} title="Sports: Gallery 2" />}
          {matchesQuery('Sports: Gallery 3') && <Carousel images={SPORTS3_IMAGES} title="Sports: Gallery 3" />}
          {matchesQuery('Active Life in Greenwood: Gallery 1') && <Carousel images={ACTIVELIFE_IMAGES} title="Active Life in Greenwood: Gallery 1" />}
          {matchesQuery('Active Life in Greenwood: Gallery 2') && <Carousel images={ACTIVELIFE2_IMAGES} title="Active Life in Greenwood: Gallery 2" />}
        </>
      )}

      {/* ── No results ── */}
      {query && !hasVisibleResults && (
        <p className="articles-no-results">No galleries match your search.</p>
      )}

    </main>
  );
};

export default GalleryPage;