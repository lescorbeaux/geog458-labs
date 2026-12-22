// Configuration structure inspired by https://github.com/mapbox/storytelling
var config = {
    accessToken: 'pk.eyJ1IjoianlhbmcxMjAiLCJhIjoiY211enVzaHdoMDB3NDJ4b3ppYjQxMmpheSJ9.GYRscFDXc97_IWa1Cf9skg', // Use your own public pk. token.
    style: 'mapbox://styles/mapbox/light-v11',
    theme: 'light', // light or dark
    showMarkers: false,
    markerColor: '#722f37',
    transitionDuration: 2000, // Milliseconds; try 4000 for a slower flight.
    title: 'Mapping America\'s Public Libraries',
    subtitle: 'Mapping Access, Opportunities, and Community Connections Across the United States.',
    byline: 'Margaret Yang · GEOG 458 · Final Project',
    footer: 'Margaret Yang | GEOG 458 | <a href="https://www.imls.gov/research-evaluation/surveys/public-libraries-survey-pls" target="_blank">Public Libraries Survey</a>',
    chapters: [
        {
            id: 'chapter1_intro',
            label: 'Chapter 1',
            alignment: 'left', // left, right, center, or full
            title: 'Geographic Distribution of Public Libraries',
            image: '', // Optional local path, e.g. ./images/context.jpg
            imageAlt: '', // Describe the image when you add one.
            description: 'Public libraries form an extensive network of information, educational and community resources across the United States. They serve from large metropolitan areas to small rural communities, and their geographic distribution reflects different population patterns and community needs. This chapter explores where public libraries are located, how their availability varies relative to population, and how individual library systems serve their surrounding communities.',
            location: {
                center: [-98.5795, 39.8283], // [longitude, latitude]
                zoom: 4,
                pitch: 0,
                bearing: 0
            },
            mapAnimation: 'flyTo', // flyTo, easeTo, or jumpTo (Step 2)
            onChapterEnter: [{layer: 'outlet-points', opacity: 0.8}],
            onChapterExit: [{layer: 'outlet-points', opacity: 0}],
            legend: {
                title: 'Public Library Locations',
                items: [
                    {color: '#8f8355', label: 'Public Library Outlet'}
                ]
            }
        },
        {
            id: 'chapter1_1',
            label: '1.1',
            alignment: 'left',
            title: '1.1 National and State-level Distribution',
            image: '',
            imageAlt: '',
            description: 'Public libraries are widely distributed across the United States, although the number of library locations varies by state. <strong>California</strong> has the highest number of public libraies (1,120), followed by <strong>New York</strong> (1,053), and <strong>Texas</strong> (869). Several Midwestern states, including Iowa, Illinois, Michigan, and Ohio, also have a relatively high number of public libraries. In contrast, <strong>Delaware</strong> has the lowest number among all the states, with only 33 public libraries, and <strong>D.C.</strong> has 27.\nHowever, states with more public libraries do not necessarily provide greater library availability to their residents. To better understand the geographic differences in library access, the following section explores the number of public libraries relative to each state\'s population.',
            location: {
                center: [-98.5795, 39.8283],
                zoom: 4,
                pitch: 0,
                bearing: 0
            },
            mapAnimation: 'flyTo',
            onChapterEnter: [{layer: 'state-choropleth', opacity: 0.8}], 
            onChapterExit: [{layer: 'state-choropleth', opacity: 0}],
            legend: {
                title: 'Number of Public Libraries',
                items: [
                    {color: '#f3e5df', label: '< 124'},
                    {color: '#ddb7b4', label: '124 - 286'},
                    {color: '#b98086', label: '287 - 458'},
                    {color: '#803d46', label: '459 - 773'},
                    {color: '#4d1c29', label: '≥ 774'}
                ]
            }
        },
        {
            id: 'chapter1_2',
            label: '1.2',
            alignment: 'left',
            title: '1.2 Public Library availability to Population',
            image: '',
            imageAlt: '',
            description: 'When taking population into account, the geographic distribution of public library availability presents a different pattern. <strong>Vermont</strong> has the highest number of public libraries <strong>per 100k residents</strong> (26.21), followed by <strong>Iowa</strong> (17.31) and <strong>Maine</strong> (17.01). States in the Great Plains generally have higher library availability. \nIn contrast, California and Texas, which previously had the highest number in public libraries, have only 2.84 and 2.78 libraries per 100k residents respectively. <strong>Florida</strong> has the lowest ratio, with 2.30 libraries per 100k residents. \nThese differences really highlight the importance of considering population when examining the distribution of public library services. However, higher availability per capita does not necessarily indicate better geographic accessibility, in which travel distances and population distribution may also influence residents\'s access to public libraries.',
            location: {
                center: [-98.5795, 39.8283],
                zoom: 4,
                pitch: 0,
                bearing: 0
            },
            mapAnimation: 'flyTo',
            onChapterEnter: [{layer: 'state-pop-choropleth', opacity: 0.8}],
            onChapterExit: [{layer: 'state-pop-choropleth', opacity: 0}],
            legend: {
                title: 'Libraries per 100k Residents',
                items: [
                    {color: '#f3e5df', label: '< 4.962'},
                    {color: '#ddb7b4', label: '4.962 - < 7.795'},
                    {color: '#b98086', label: '7.794 - < 13.302'},
                    {color: '#803d46', label: '13.302 - < 17.307'},
                    {color: '#4d1c29', label: '≥ 17.307'}
                ]
            }
        },
        {
            id: 'chapter2_1',
            label: '2.1', 
            alignment: 'left',
            title: '2.1 Distribution Across Different Geographic Regions',
            image: '',
            imageAlt: '',
            description: 'Public libraries are classfied into four geographic categories based on population size and proximity to urban areas: city, suburban, town, and rural. City libraries are located within urban centers, while suburban libraries are located in surrounding urbanized areas. Town libraries serve smaller urban communities outside larger urban areas, whereas rural libraries are located outside urban areas.\nAmong the 16,522 public library outlets, <strong>rural</strong> libraries account for the largest proportion (43.26%), followed by <strong>suburban</strong> libraries (24.76%), <strong>city</strong> libraries (17.38%), and <strong>town</strong> libraries (14.60%). From the map, city and suburban libraries are concentrated around major metropolitan areas, while rural libraries are more widely distributed, especially across the midwest and northeastern regions.\nAlthough rural libraries account for the largest proportion of library outlets, this does not necessarily indicate greater access to library services. The following section examines how library sizes and opening hours vary across these four geographic categories.',
            location: {
                center: [-98.5795, 39.8283],
                zoom: 4,
                pitch: 0,
                bearing: 0
            },
            mapAnimation: 'flyTo',
            onChapterEnter: [{layer: 'locale-points', opacity: 0.8}],
            onChapterExit: [{layer: 'locale-points', opacity: 0}],
            legend: {
                title: 'Library by Community Type',
                items: [
                    {color: '#803d46', label: 'City'},
                    {color: '#c29452', label: 'Suburban'},
                    {color: '#55577f', label: 'Town'},
                    {color: '#a1ad58', label: 'Rural'}
                ]
            }
        },
        {
            id: 'chapter2_2',
            label: '2.2',
            alignment: 'center',
            title: '2.2 Comparison of Opening Hours and Library Sizes',
            images: [
                './data_process/library_size.png', './data_process/library_hours.png'
            ],
            imageAlt: 'Top bar chart showing median library size by community type. Lower bar chart showing median library opening hours per week by community type.',
            description: 'Although rural libraries account for the largest proportion of public library outlets in the United States, they tend to have smaller physical spaces and shorter opening hours compared to libraries in othe rtypes of communities.\n<strong>Suburban</strong> and <strong>city</strong> libraries have similar median sizes of approximately <strong>13,570</strong> and <strong>13,300</strong> square feet. Respectively, while <strong>rural</strong> libraries have a median size of only <strong>3,200</strong> square feet. A similar pattern can be observed in weekly opening hours. <strong>Suburban</strong> libraries typically open around <strong>52</strong> hours per week, compared to only <strong>34</strong> hours for <strong>rural</strong> libraries.\nThese differences suggest that a greater number of library outlets does not necessarily translate into greater service capacity. While rural libraries are widely distributed across the country, their smaller physical spaces and shorter opening hours may limit the resources and services available to local communities.',
            location: {
                center: [-98.5795, 39.8283],
                zoom: 4,
                pitch: 0,
                bearing: 0
            },
            mapAnimation: 'flyTo',
            onChapterEnter: [{layer: 'locale-points', opacity: 0.8}],
            onChapterExit: [{layer: 'locale-points', opacity: 0}],
        },
        {
            id: 'chapter3_1',
            label: '3.1',
            alignment: 'left',
            title: '3.1 Digital Resources and Internet Access',
            image: './data_process/comp_usage.png',
            imageAlt: 'A horizontal bar chart showing top 10 states and dc of omputer usage.',
            description: 'Beyond providing physcial spaces and traditional reading materials, public libraries also play an important role in providing digital resources and technology access to their communities.\nThe map presents the availability of public internet computers per 100k residents. <strong>DC</strong> has the highest availability (142.40), followed by <strong>Iowa</strong> (136.73), and <strong>Wyoming</strong> (131.38). Similar to the geographic pattern observed in <em>Section 1.2</em>, several states in Midwest and Great Plains have relatively high resource avilability after adjusting for population. In contrast, <strong>Pennsylvania</strong>, <strong>Hawaii</strong>, and <strong>Texas</strong> has the lowest number of public internet computers per capita.\nHowever, higher resource availability does not necessarily correspond to higher utilization. <strong><em>DC leads in both computer availability and usage, while Nevada ranks among the five lowest in availability but the five highest in computer usage per capita.</em></strong> This comparison suggests that some communities may experience greater demand relative to their available digital resources.',
            location: {
                center: [-98.5795, 39.8283],
                zoom: 4,
                pitch: 0,
                bearing: 0
            },
            mapAnimation: 'flyTo',
            onChapterEnter: [{layer: 'digital-choropleth', opacity: 0.8}],
            onChapterExit: [{layer: 'digital-choropleth', opacity: 0}],
            legend: {
                title: 'Public Computers per 100k Residents',
                items: [
                    {color: '#e8eff2', label: '< 53.234'},
                    {color: '#c2d4dd', label: '53.234 - < 75.432'},
                    {color: '#91afbf', label: '75.432 - < 89.223'},
                    {color: '#567c8d', label: '89.223 - < 110.486'},
                    {color: '#2d5965', label: '≥ 110.486'}
                ]
            }
        },
        {
            id: 'chapter3_2',
            label: '3,2',
            alignment: 'center',
            title: '3.2 Educational Programs and Community Engagement',
            image: './data_process/program_atten.png',
            imageAlt: 'A side-by-side bar chart comparing educational program counts and attendance percentage.',
            description: 'Public libraries also serve as educational and community spaces by offering a variety of programs targeting different age groups. The chart compares the distribution of program sessions and attendance across five target audiences.\nAlthough <strong>adult programs account for the largest proportion of program offerings (32.57%)</strong>, they represent <strong>only 19.89% of total attendance</strong>. In contrast, programs targeting children aged 0-11 collectively account for <strong>48.17% of program offerings and 56.34% of attendance</strong>, highlighting the important role of public libraries in childhood education and developement.\nAnother interesting findings is that general audience programs account for <strong>only 9.23% of program offerings, but attract 17.69% of total attendance</strong>. Young adult programs have the lowest share of attendance (6.08%).\nThe difference between program offerings and attendance provide a better understanding of how communities engage with public library services. These patterns may help inform future program planning and resource allocation, allowing public libraries to better respond to the educational and social needs of different communities.',
            location: {
                center: [-98.5795, 39.8283],
                zoom: 4,
                pitch: 0,
                bearing: 0
            },
            mapAnimation: 'flyTo',
            onChapterEnter: [{layer: 'outlet-points', opacity: 0.8}],
            onChapterExit: [{layer: 'outlet-points', opacity: 0}]
        },
        {
            id: 'chapter4_1',
            label: '4.1',
            alignment: 'center',
            title: '4.1 Sources of Financial Support',
            image: './data_process/fund_source.png',
            imageAlt: 'A pie chart showing sources of financial support received, local government has highest share of revenue supported.',
            description: 'Financial support is essential for public libraries to maintain their facilities, provide resources, and offer educational and community services. In FY2024, public libraries in the dataset received approximately $17.81 billion in operating revenue from various sources.\n<strong>Local governments</strong> contributed the largest proportion of operating revenue (85.61%), followed by <strong>other sources</strong> (7.30%), and <strong>state governments</strong> (6.60%). <strong>Federal government</strong> funding accounted for only 0.49% of total operating revenue.\nThe reliance on local government funding raises questions about how differences in local economic conditions and government budgets may influence the financial resources available to public libraries. This may contribute to geographic disparities in the resources and services that libraries are able to provide to their communities.',
            location: {
                center: [-98.5795, 39.8283],
                zoom: 4,
                pitch: 0,
                bearing: 0
            },
            mapAnimation: 'flyTo',
            onChapterEnter: [{layer: 'outlet-points', opacity: 0.8}],
            onChapterExit: [{layer: 'outlet-points', opacity: 0}]
        },
        {
            id: 'chapter4_2',
            label: '4.2',
            alignment: 'left',
            title: '4.2 Geographic Differences in Financial Resources',
            image: '',
            imageAlt: '',
            description: 'Public library operating revenue per capita varies considerably across the United States. <strong>DC</strong> and <strong>Colorado</strong> have the highest operating revenue per capita, at $110.62 and $108.14, followed by Ohio, New York, and Illinois. In contrast, several southern states, including <strong>Mississippi, Texas, Georgia, Tennessee, and Alabama</strong>, have operating revnue below $30 per resident.\nConsidering the reliance on local government funding disucussed in the previous section, these geographic disparities may reflect differences in local economic conditions, government budgets, and funding priorities. Unequal financial resources may also influence the ability of public libraries to maintain facilities, expand their collections, and provide educational and community services.\nThese geographic differences raise a further question: <strong><em>are greater financial resources associated with higher levels of public library usage?</em></strong>',
            location: {
                center: [-98.5795, 39.8283],
                zoom: 4,
                pitch: 0,
                bearing: 0
            },
            mapAnimation: 'flyTo',
            onChapterEnter: [{layer: 'fund-choropleth', opacity: 0.8}],
            onChapterExit: [{layer: 'fund-choropleth', opacity: 0}],
            legend: {
                title: 'Operating Revenue per Capita $',
                items: [
                    {color: '#eaf0e8', label: '< 29.276'},
                    {color: '#cddbc9', label: '29.276 - < 46.443'},
                    {color: '#a3b6a0', label: '46.443 - < 66.797'},
                    {color: '#64816a', label: '66.797 - < 87.204'},
                    {color: '#354f3b', label: '≥ 87.204'}
                ]
            }
        },
        {
            id: 'chapter4_3',
            label: '4.3',
            alignment: 'center',
            title: '4.3 Relationship Between Funding and Library Usage',
            image: './data_process/r_fund_usage.png',
            imageAlt: 'A scatterplot showing positive relationship between government funding and library usage.',
            description: 'The scatterplot reveals a <strong><em>strong positive correlation (r = 0.726) between public library operating revenue per capita and annual library visits per capita</em></strong>. States with greater financial resources generally experience more library visits, highlighting the importance of financial support in sustaining public library services and community engagement.\nInterestingly, <strong>Vermont</strong> has the second-highest annual library visits per capita despite receiving considerably less operating revenue per capita than Colorado. <strong>Vermont and Iowa</strong>, which have relatively high levels of library visits, also rank among the states with the highest library availability per capita which is discussed in <em>Chapter 1</em>.\nThese findings highlight the importance of considering both financial resources and geographic accessibility when evaluating public library usage. Financial support, accessible facilities, and services that respond to community needs are all important components of a well-functioning pubic library system.',
            location: {
                center: [-98.5795, 39.8283],
                zoom: 4,
                pitch: 0,
                bearing: 0
            },
            mapAnimation: 'flyTo',
            onChapterEnter: [{layer: 'fund-choropleth', opacity: 0.8}],
            onChapterExit: [{layer: 'fund-choropleth', opacity: 0}]
        },
        {
            id: 'conclusion',
            label: 'Conclusion',
            alignment: 'center',
            title: 'Conclusion',
            image: '',
            imageAlt: '',
            description: 'Through a geographic perspective, this StoryMap demonstrates that public library accessibility extends beyond the physical presence of library facilities. Library size, opening hours, digital resources, educational programs, and financial resources all contribute to the opportunities available to different communities.\nUnderstanding these geographic disparities can help library administrators, policymakers, and community organizations better identify differences in resource availability and inform future planning and resource allocation. Eventually, building a more accessible and equitable public library system requires consideration of the diverse geographic, economic, and social characteristics of the communities that public libraries serve.',
            location: {
                center: [-98.5795, 39.8283],
                zoom: 4,
                pitch: 0,
                bearing: 0
            },
            mapAnimation: 'flyTo',
            onChapterEnter: [{layer: 'outlet-points', opacity: 0.8}],
            onChapterExit: [{layer: 'outlet-points', opacity: 0}]
        },
        {
            id: 'explore',
            label: 'Explore',
            alignment: 'left',
            title: 'Explore Your Local Libraries',
            image: '',
            imageAlt: '',
            description: 'Now that we have explored public libraries from a national perspective, let\'s bring the story closer to home.\nUse the <strong>geolocation tool</strong> on the top right to locate yourself on the map and discover public libraries in your surrounding area. Click on individual library points to explore their names, addresses, and contact information.\nFeel free to zoom in, zoom out and drag the map to discover libraries in your own community or anywhere across the United States.',
            location: {
                center: [-98.5795, 39.8283],
                zoom: 4,
                pitch: 0,
                bearing: 0
            },
            mapAnimation: 'flyTo',
            onChapterEnter: [{layer: 'outlet-points', opacity: 0.8}],
            onChapterExit: [{layer: 'outlet-points', opacity: 0}]
        }
    ]
};