import {Action_Class} from "../../Actions/Page_Actions"

const action= new Action_Class

export class VeeAdmin_AddRoomPage{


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

      // Verification function to Verify the partnersite State

      verifyRoomname(decs,name)  

      {
          cy.get(this.getRoomDecs).each(($e, index, $list) =>{
              const text=$e.text()

              if(text.includes(decs))

              {
                  cy.get(this.getRoomName).eq(index).then(function(getroom){
          const facilityname= getroom.text()
          expect(facilityname).to.equal(name)  
  })
      }
  })
      }
       
AddroomFacility(roomNo, roomDecs)
{
 
  action.SetText(this.roomNo, roomNo)

  action.SetText(this.roomDesc, roomDecs)
  action.wait()
  action.ClickElementBy_Xpath(this.saveRoom_btn)
  
}
SearchRoom(Search)
{
 
  action.SetText(this.search_Box, Search)
 
  
}

}
