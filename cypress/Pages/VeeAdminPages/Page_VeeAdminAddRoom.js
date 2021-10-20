import {Action_Class} from "../../Actions/Page_Actions"

const action= new Action_Class

export class VeeAdmin_AddRoomPage{

// Following are the Locators for Add roome Page
    roomNo = 'input[data-placeholder= "Room No"]'

    roomDesc = 'input[formcontrolname= "description"]'

    room_tab = '//div[contains(text(), "Room")]'
    addRoom_btn = '//span[contains(text(), " Add Room ")]'
  saveRoom_btn =   '//span[contains(text(), "Save")]'
  search_Box = 'input[placeholder= "Search..."]'
  getRoomName = 'table[class="table soc-table ng-star-inserted"]>tbody>tr td:nth-child(1)'
  getRoomDecs = 'table[class="table soc-table ng-star-inserted"]>tbody>tr td:nth-child(2)'
  


     //Function for Click to navigate to room 
     clickonroom_tab(){
    action.wait()
    action.ClickElementBy_Xpath(this.room_tab)
        }


    clickonAddroom(){
      action.wait()
      action.ClickElementBy_Xpath(this.addRoom_btn)
      
      }

      // Verification function to Verify the Room added

      verifyRoomname(decs,newroom)  

      {
          cy.get(this.getRoomDecs).each(($e, index, $list) =>{
              const text=$e.text()

              if(text.includes(decs))

              {
                  cy.get(this.getRoomName).eq(index).then(function(getroom){
          const roomname= getroom.text()
          expect(roomname).to.equal(newroom)  
  })
      }
  })
      }
   // Add new room with room disc function     
AddroomFacility(newroom, roomDecs)
{
 
  action.SetText(this.roomNo, newroom)

  action.SetText(this.roomDesc, roomDecs)
  action.wait()
  action.ClickElementBy_Xpath(this.saveRoom_btn)
  
}
   // Search room with search filters     

SearchRoom(Search)
{
 
  action.SetText(this.search_Box, Search)
 
  
}

}
