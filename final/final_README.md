# Final Project: Mapping America's Public Libraries
## Margaret Yang

## 1 Project Overview and Main Intention
Public libraries serve as an important community space that not only provide educational programs, but also access to technology and social services. However, the availability of these resources changes across different states and community types. This project explores public libraries across United States through an interactive StoryMap, focusing on their geographic distribution, accessibility, resources and community engagements.    

The main intention of this project is to asess these geographic differences and develop a better understanding of how public libraries serve different communities. The project is presented through four main themes: geographic distribution and community space, urban-rural differences, educational and digital resources in public libraries, and financial support and library usage. By visualizing spatial patterns and analyzing statistics behind the data, this project aims to highlight potential disparities in library accessibility and resource distribution.    

## 2 Target Audience
The target audience of this project are library administrators, NGOs, policymakers and the general public who is interested about public libraries. The project may provide useful insights for these audiences to better understand the current state of public libraries and make informed decisions regarding future planning, resource allocation and community services. Meanwhile, the StoryMap format makes the information more accessible to the general public, which they can better understand the role of public libraries within their communities.    

## 3 Design Sketch
I chose to develop an interactive StoryMap because it allows me to build a narrative through a series of related research questions. The layout of this project includes an interactive background map, scrolling narrative cards, supplementary charts, and legends. As users scroll through different chapters, the map automatically change its geographic extent and layers according to the corresponding content. 

For the visual design, I wanted to create a classic library aesthetic, using a warm ebige background and muter colors. Different color schemes are used to distinguish the major themes, but mainting viusal consistency throughout the project. For the base map, both point maps and choropleth maps are used to showing library locations and state-level geographic patterns. Bar plots, donut chart and scatterplots are used to present supplementary statistical comparision and relationships.

I also incorporated interactive features, such as zooming, panning, legends and geolocation controls, which users can explore the StoryMap in their own way and create a more personalized experience.

## 4 Data
The primary data source for this project the Fiscal Year 2024 [Public Libraries Survey (PLS)](https://www.imls.gov/research-evaluation/surveys/public-libraries-survey-pls)published by Institute of Museum and Library Services (IMLS). This project is mainly developed based on two datasets from the survey: the library outlet dataset and the administrative entity dataset. The library outlet dataset provides information about indiviudal library locations, geographic coordinates, community types,building sizes, and operating hours. The administrative entity dataset provides information about library systems, including digital resources, numbers of program offering, attendance, financial resources and library visits.

I also use state [boundary](https://www.census.gov/geographies/mapping-files/time-series/geo/cartographic-boundary.2024.html#list-tab-1883739534) and [population](https://data.census.gov/table/ACSDP1Y2024.DP05?q=2024+state+population&t=Populations+and+People) data from U.S. Census Bureau to conduct state-level spatial visualization and calculate normalized population indicators. The study are covers all 50 U.S. states and the District of Columbia, excluding U.S. territories.

## 5 Workflow