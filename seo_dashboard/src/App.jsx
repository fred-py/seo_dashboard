import * as React from 'react';
import './App.css';
import LineChart from './components/line-chart/LineChart'
import MetadataForm from './components/form/Form';
import { Button } from '@/components/ui/button'

import axios from 'axios';
import {
  SidebarProvider,
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarInset,
  SidebarGroupLabel,
 } from './components/ui/sidebar';




// Variables can be defined outsite of function component
// in order to avoid being redefined everytime the page is reloaded
// NOTE: General rule, if a variable does not need parameter from within
// the function, it can/should be defined outside that function

const RANKING_ACTIONS = {
  RANKING_FETCH_INIT: 'RANKING_FETCH_INIT',
  RANKING_FETCH_SUCCESS: 'RANKING_FETCH_SUCCESS',
  RANKING_FETCH_FAILURE: 'RANKING_FETCH_FAILURE',
}



const rankingReducer = (state, action) => {
  // This reducer managers the state for RANKING
  // based on the action type
  // Declarative programming
  // If action.type=== 'REMOVE RANKING'
  // Sets new list excluding item that
  // has been removed by clicking the button
  // New lists contains all items with an ObjectID
  // that is not equal !==(unequal value and obj type operator)
  // to the removed objectID
  switch (action.type) {
    case RANKING_ACTIONS.RANKING_FETCH_INIT:
      return {
        ...state,
        isLoading: true,
        isError: false,
      };
    case RANKING_ACTIONS.RANKING_FETCH_SUCCESS:
      return {
        ...state,
        ranked: action.payload.ranked,
        unranked: action.payload.unranked,
        dropped: action.payload.dropped,
        isLoading: false,
        isError: false,
      };
    case RANKING_ACTIONS.RANKING_FETCH_FAILURE:
      return {
        ...state,
        isLoading: false,
        isError: true,
      };
    /*
    case RANKING_ACTIONS.REMOVE_RANKING:
      return {
        ...state,
        data: state.data.filter(
          (RANKING) => action.payload.objectID !== RANKING.objectID
        ),
      } ; */
    default:
      throw new Error();
  }
};

// State is used to modify information overtime
  // eg. const [value, setValue] = React.useState('');
  // the first entry value/searchTerm refers to the current
  // state, in this case an empty string
  // the second entry setValue, is a function to update this state
const useStorageState = (key, initialState) => {
  // This custom hook can be used multiple times to handle side effects
  // Key argument must be a unique identifier
  // Otherwise multiple hooks will work on the same local
  // storage key/value pair
  const [value, setValue] = React.useState(
    localStorage.getItem(key) || initialState
  );  // useState is a React Hook
  
  // useEffect to take care of reats side effects
  // Using it here so it is centralised
  // instead of localStorage being called from a handler
  React.useEffect(() => {
    localStorage.setItem(key, value)
  }, [value, key]);
  // callback.event handler will be
  // passed as a function in props
  // to another component
  return [value, setValue];
};


//const API_ENDPOINT = 'https://seo-tracker.fastapicloud.dev/fetch_all/';
//const API_ENDPOINT = 'http://localhost:8000/fetch_all/';

const DOMAIN_RANK_ENDPOINT = 'https://seo-tracker.fastapicloud.dev/fetch/rank/domains/';
//const DOMAIN_RANK_ENDPOINT = 'http://localhost:8000/fetch/rank/domains/';

const TOP_10_ENDPOINT = 'https://seo-tracker.fastapicloud.dev/get/top-10/rank'
//const TOP_10_ENDPOINT = 'http://localhost:8000/get/top-10/rank'

// When no business logic is present and the function's only
// purpose is to return a value, curly brackets can be removed
const App = () => {
  
  const [searchTerm, setSearchTerm] = useStorageState(
    'search',
    ''
  );

  const emptyDomainRank = {
      ranked: [],
      unranked: [],
      dropped: [],
      isLoading: false,
      isError: false,
  };

  const emptyTop10Rank = {
    data: [],
    isLoading: false,
    isError: false,
  };

  //  The empty dependency array ensures side effect 
  // runs only once the component renders for the first time
  const [ranking, dispatchRanking] = React.useReducer(
    rankingReducer, 
    {
      domain: emptyDomainRank,
      top10: emptyTop10Rank,
    }
  );


  const [selectedLocation, setSelectedLocation] = React.useState(null)
  const [selectedService, setSelectedService] = React.useState(null)
  const [selectedKeyword, setSelectedKeyword] = React.useState(null)

  // API params
  const domainParams = {
    location: selectedLocation,
    service: selectedService,
    domain: 'unitedpropertyservices.au'  
  }

  const top10Params = {
    location: selectedLocation,
    service: selectedService,
  }

  // To be used for conditional rendering
  // of the chart
  // If ranking.ranked is false
  // ranking.ranked.length is not called
  const hasData = ranking.ranked && ranking.ranked.length > 0;

  const handleFetchDomainRanking = React.useCallback(async() => {
    if (!domainParams.location || !domainParams.service) {
      alert('Location and service must be selected')
      return;
    } 
    dispatchRanking({ type: 'RANKING_FETCH_INIT', key: 'domain'});

    try {
      const result = await axios.post(DOMAIN_RANK_ENDPOINT, domainParams)

      dispatchRanking({
        type: 'RANKING_FETCH_SUCCESS',
        key: 'domain',
        payload: result.data,
      });
      console.log(result.data)
    } catch {
      dispatchRanking({type: 'RANKING_FETCH_FAILURE', key: 'domain'})
    } 
  }, [selectedLocation, selectedService]);


  const handleFetchTop10Rank = React.useCallback(async() => {
    if (!top10Params.location || !top10Params.service) {
      alert('Location and service must be selected')
      return;
    } 
    dispatchRanking({ type: 'RANKING_FETCH_INIT', key: 'top10'});

    try {
      const result = await axios.post(TOP_10_ENDPOINT, top10Params)

      dispatchRanking({
        type: 'RANKING_FETCH_SUCCESS',
        key: 'top10',
        payload: result.data,
      });
      console.log(result.data)
    } catch {
      dispatchRanking({type: 'RANKING_FETCH_FAILURE', key: 'top10'})
    } 
  }, [selectedLocation, selectedService]);
  

  const handleView = () => {
    handleFetchDomainRanking();
    //handleFetchTop10Rank();
  }


  // Use 'event' as a parameter to access
  // the event object in an event handler
  const handleSearch = (event) => {
    setSearchTerm(event.target.value);
  };
  
  {/*const searchedRANKING = ranking.ranked.filter((RANKING) => {
    // Checks if RANKING title exits
    // Returns boolean
    // toLowerCase() method must be call on both 
    // existing title and title input
    return RANKING.keyword.toLowerCase().includes(searchTerm.toLowerCase());
  }); */}

  return (
    <SidebarProvider>
    <Sidebar>
      <SidebarContent>
        <SidebarGroup>
        <SidebarGroupLabel className='justify-center text-center'>Domain Ranking Overtime</SidebarGroupLabel>
          <MetadataForm
            selectedLocation={selectedLocation}
            setSelectedLocation={setSelectedLocation}
            selectedService={selectedService}
            setSelectedService={setSelectedService}
          />
          <Button variant='default' 
            onClick={handleView}
            disabled={!selectedLocation || !selectedService}
          >
            View Ranking
          </Button>
        </SidebarGroup>
      </SidebarContent>

      <SidebarContent>
        <SidebarGroup>
        <SidebarGroupLabel className='justify-center text-center'>Top 10 By Keyword</SidebarGroupLabel>
          
        </SidebarGroup>
      </SidebarContent>

    </Sidebar>

    <SidebarInset>
    
      <div>
        <h2>UNITED ORGANIC SEO RANK</h2>
        <hr />

        {ranking.isError && <p>Something went wrong...</p>}

        {ranking.isLoading ? (
          <p>Loading...</p>
        ) : (
          hasData && <LineChart data={ranking} />
        )}
        
      </div>
      
    </SidebarInset>
    </SidebarProvider>
  );
};


// Object Destructing instead
// {search, onSearch} replaces props container
// And the props object is destructured right away  
// in the components function signature
// ALl the object information can be accessed instead of
// Destructuring in the traditional way eg. props.search and props.onSearch
// Refer to page 70
const InputWithLabel = ({ 
  id,
  value,
  type = 'text',
  onInputChange,
  isFocused,
  children,
}) => {
  // React Fragment allows for grouping of 
  // multiple React elements without introducing
  // additional DOM element.
  // Eg.. below without React.Fragment
  // the use of <div> would be needed to enable
  // returning Label and Input side by side
  // Short hand for frament is to simply write <></>
  return (
    <React.Fragment>
      <label htmlFor={id}>{children}</label>
      &nbsp;
      <input
        id={id}
        type={type}
        // Assigning value attribute synchronises 
        // both React and HTML states
        // Without passing the value attribute
        // HTML is not aware of the React state eg. searchTerm
        // Refer to <Search search={searchTerm}.../>
        value={value}
        autoFocus={isFocused}
        onChange={onInputChange} />
    </React.Fragment>
  );
}

// When no business logic is present and the function's only
// This also applies when a component only returns JSX
// purpose is to return a value, curly brackets can be removed
// Return statement can be removed since
// in a concise body an implicit return statement is attached.
//
const List = ({ list, onRemoveItem }) => {  
    // props is being deconstructed right away by passing 'list'
    // instead of props then props.list.map()...

    // List component iterates an array using map() method
    // It calls Item component using ObjectID as a unique identifier
    // Item component then renders a list of items
    // props are used to pass down information down to the component hierarchy
    return (
    <ul>
      {list.map((item) => ( // list is assigned in the app component
        /* key attribute is used when rerendering a list,
          although not compulsory, React can more efficiently 
          check if an item has been changed. The value can be any id
          that represents the obj in a list
          If no id is present, something like a title can be used as long 
          as the title does not change. Last resort would be to use the index
          Refer to page 36 of The Road to React*/
          <Item
            key={item.objectID}
            item={item}
            onRemoveItem={onRemoveItem}
          />
        ))}
    </ul>
  )};

const Item = ({ item, onRemoveItem }) => (
  // props is being deconstructed right away by passing 'item'
  // instead of props then props.item.url...
  // Item component renders a list of items
  <li>     
    <span>
      <a href={item.id}>{item.date}</a>
    </span>
    <span>{item.location}</span>
    <span>{item.keyword}</span>
    <span>{item.position}</span>
    <span>
      {/* Using JS bind method onClick={() => } allows
      biding arguments directly to the function to be used
      when executing eg. onRemoveItem(insert_argument) */}
      <button type="button" onClick={() => onRemoveItem(item)}>
        Dismiss
      </button>
    </span>
  </li>
)

const ButtonCustom = ({ type = 'button', handleClick, children }) => {
  // Using type as a property makes the component
  // more generic and allows for the type to be 
  // changed at the parent level eg. type="submit"
  // children prop works as label
  return (
    <button type={type} onClick={handleClick}>
      {children}
    </button>
  );
};

const Checkbox = ({ label, value, onChange }) => {
  return (
    <label>
      <input type="checkbox" checked={value} onChange={onChange}/>
      {label}
    </label>
  );
};


export default App