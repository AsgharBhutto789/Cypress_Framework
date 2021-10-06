//import {ActionClass} from "../WebActions/PageActions" 
import {Action_Class} from "../../Actions/Page_Actions"

const action= new Action_Class

export class VeeAdmin_AddPartnerSitesPage{

    // Following are the Locators for Add PartnerSite Page
    partnersitename = 'input[data-placeholder=Name]'

    description = 'input[data-placeholder=Description]'

    address = 'input[formcontrolname=address]'

    zipcode = 'input[data-placeholder=Zipcode]'

    city = 'input[aria-label=city]'

    state = 'mat-select[placeholder="State"]'

    selectState= '//span[contains(text(),"Alaska")]'

    mobileNumber_Countryselection = '//*[@name="phone"]/div/button'

    cellNumber = 'input[type=tel]'

    twoFactor = 'mat-select[formcontrolname=isTFAEnabled]'

    twoFactor_Disable = '//span[contains(text(),"Disable")]'

    save_btn = '//span[contains(text(),"Save")]'

    update_btn = '//span[contains(text(),"Update")]'

    close_btn = '//span[contains(text(),"Cancel")]'

    
//

   //Function for Adding new partnersite
    AddNewPartnersite(name, desc, phoneNumber, addres, zip)
    
    {

    action.SetText(this.partnersitename, name)
    action.SetText(this.description, desc)
    action.SetText(this.cellNumber, phoneNumber)
    //action.ClickElementBy_Xpath(this.mobileNumber_Countryselection)
    action.SetText(this.address, addres)
    action.SetText(this.zipcode, zip)
    
    action.ClickElement(this.state)

    action.ClickElementBy_Xpath(this.selectState)

    action.ClickElement(this.twoFactor)

    action.ClickElementBy_Xpath(this.twoFactor_Disable)

    action.ClickElementBy_Xpath(this.save_btn)

    }

//Function for Updating new partnersite
UpdatePartnersite(name, cityname)
    
{

    action.ClearText(this.partnersitename)
    action.SetText(this.partnersitename, name)
    action.SetText(this.city, cityname)

    action.ClickElementBy_Xpath(this.update_btn)
    action.wait()
}



}