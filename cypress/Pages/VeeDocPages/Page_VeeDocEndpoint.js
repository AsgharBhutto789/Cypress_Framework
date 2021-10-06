import {Action_Class} from "../../Actions/Page_Actions" 

const action = new Action_Class

export class VeeDoc_EndpointPage{


    // Following are the Locators for Endpoint Pages
    online_btn = '//span[contains(text(),"Online")]'

    offline_btn = '//span[contains(text(),"Offline")]'

    busy_btn = '//span[contains(text(),"Busy")]'

    searchEndpoint = '#mat-input-0'

    refreshIcon = '.icon_vm_refresh'

    connectEndpoint_btn = '.btn-vm-auth'

    confirmConnect = '//button[@type="button" and @tabindex="-1"][1]'
   
    endCall = '.icon_vm_phone_decline'

    confirmEndSession = '//button[@type="button" and @color="warn"]'

    getEndpointname ='div[class=place]'

    surveyDialog ='mat-dialog-container[role=dialog]'

    skipDialog = '//span[contains(text(),"Skip")]'

    getEndpointNameColumn = 'table[id="myTable"]>tr td:nth-child(3)'

    getConnectColumn = 'table[id="myTable"]>tr td:nth-child(7)>.btn-vm-auth'

    //

    //Function for Connecting to Endpoint Session
    Connect_EndpointSession(){

    action.wait()
    action.ClickElementBy_Xpath(this.online_btn)
    action.EnterAndSearch(this.searchEndpoint, 'zeeshan')

    // action.wait()
    // action.ClickElement(this.connectEndpoint_btn)

    // action.ClickElementBy_Xpath(this.confirmConnect)
    action.wait()
    }

     //Function for Confirm Connecting to Endpoint Session
     Confirm_EndpointSession(){

      action.ClickElementBy_Xpath(this.confirmConnect)
      action.wait()
      }

    //Function for Ending Session with Endpoint
    EndSession(){
    
    cy.wait(20000)
    action.ClickElement(this.endCall)
    action.ClickElementBy_Xpath(this.confirmEndSession)
    action.wait()
    
}

  //Function for Ending Session with Endpoint
    SkipFeedbackDialog(){

    action.ClickElementBy_Xpath(this.skipDialog)
    
    
}

//Function for Click to Connect Endpoint button on the basis of required search
clickonConnectBtn(endpointname)  
{

    cy.get(this.getEndpointNameColumn).each(($e, index, $list) =>{

        const text=$e.text()
        if(text.includes(endpointname))
        {

            cy.get(this.getConnectColumn).eq(index).then(function(connect){

   action.ClickElement(connect)
   
   // expect(cityname).to.equal(city)  

    })

        }
    })
}


}