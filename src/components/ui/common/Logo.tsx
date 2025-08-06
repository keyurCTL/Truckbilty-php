const Logo = () => {     
     return (
          <>
               <div className="flex items-center justify-center">
                    <img className="hidden dark:block mx-auto max-w-full w-[200px] lg:w-[250px] mb-5"
                         src="/media/truckbilty-logo/Truck Bilty-09.svg" alt="truckbilty-logo" />
                    <img className="block dark:hidden mx-auto max-w-full w-[200px] mb-5 lg:w-[250px]"
                         src="/media/truckbilty-logo/Truck Bilty-09.svg" alt="truckbilty-logo" />
               </div>
          </>
     )
}

export default Logo;