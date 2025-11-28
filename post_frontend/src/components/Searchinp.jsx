import { useState } from "react";
import "../css/SearchBar.css"


export default function SearchInp( {onSearch}) {

const [search,setSearch]=useState("")




    return (
      <div className="row px-5">

      <div className="margin-bottom-2xl margin-auto laptop:line-length-xl  col-8">
  
        <div className="ais-SearchBox">
          <div className="form icons-search position-relative" style={{ "--input-placeholder-color": "var(--fa-md-gravy)" }}>
  
            <div className="with-icon-before rounded-5" 
                 style={{ "--input-with-icon-color": "var(--fa-navy)", "--input-border-color": "var(--fa-navy)" }}>
  
              <svg
                viewBox="0 0 512 512"
                aria-hidden="true"
                className="svg-inline--fa fa-magnifying-glass"
              >
                <path
                  fill="currentColor"
                  d="M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 
                      0 45.3s-32.8 12.5-45.3 0L330.7 376C296.3 401.1 253.9 416 
                      208 416 93.1 416 0 322.9 0 208S93.1 0 208 
                      0 416 93.1 416 208zM208 352a144 144 
                      0 1 0 0-288 144 144 0 1 0 0 288z"
                />
              </svg>
  
  
              <input
                id="search-input"
                name="search-input"
                type="number"
                placeholder="Search posts"
                value={search}
                onChange={(s)=>setSearch(s.target.value)}


                
              />
            </div>
  
            <span className="icons-search-clear">
              <button
                aria-label="Clear Current Search"
                className="link size-lg margin-0 padding-y-2xs padding-x-xs"
                style={{
                  "--button-color": "var(--fa-gravy)",
                  "--button-hover-color": "var(--fa-red)",
                  "--button-box-shadow-width": 0
                }}
              >
                <svg
                  viewBox="0 0 512 512"
              
                  className="svg-inline--fa fa-circle-xmark"
                >
                  <path
                    fill="currentColor"
                    d="M256 512a256 256 0 1 0 0-512 
                        256 256 0 1 0 0 512zM167 167c9.4-9.4 
                        24.6-9.4 33.9 0l55 55 55-55c9.4-9.4 
                        24.6-9.4 33.9 0s9.4 24.6 0 33.9l-55 
                        55 55 55c9.4 9.4 9.4 24.6 
                        0 33.9s-24.6 9.4-33.9 0l-55-55-55 
                        55c-9.4 9.4-24.6 9.4-33.9 
                        0s-9.4-24.6 0-33.9l55-55-55-55c-9.4-9.4-9.4-24.6 
                        0-33.9z"
                  />
                </svg>
              </button>
            </span>
  
          </div>
        </div>
  
      </div>

      <a
      className="btn btn-success ps-3 col-2"

      onClick={onSearch}
      
      
      >Search</a>

              
      </div>
    );
  }
  