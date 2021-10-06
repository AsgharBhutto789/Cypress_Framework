//import {ActionClass} from "../WebActions/PageActions" 
import {Action_Class} from "../../Actions/Page_Actions"

const action= new Action_Class

export class VeeAdmin_AddFacilitiesPage{

    // Following are the Locators for Add PartnerSite Page
    facilityname = 'input[data-placeholder=Name]'

    address = 'input[formcontrolname=address]'

    zipcode = 'input[data-placeholder=Zipcode]'

    city = 'input[aria-label=city]'

    state = 'mat-select[placeholder="State"]'

    selectState= '//span[contains(text(),"'

    selectState1= '")]'

    partnersite = 'mat-select[placeholder="Partner Site"]'

    selectPartnersite= '//span[contains(text(),"'
    
    selectPartnersite1= '")]'

    mobileNumber_Countryselection = '//*[@name="phone"]/div/button'

    cellNumber = 'input[type=tel]'

    tableausite = 'mat-select[placeholder="Tableausite"]'

    selectTableausite = '//span[contains(text(),"'

    selectTableausite1= '")]'

    specialties = 'mat-select[placeholder="Specialties"]'

    selectSpecialties = 'span[class="mat-option-text"]'

    save_btn = '//span[contains(text(),"Save")]'

    update_btn = '//span[contains(text(),"Update")]'

    close_btn = '//span[contains(text(),"Cancel")]'

    tab = 'input'

    // checkBox = 'input[type=checkbox]'

    // dropdown = 'input[type=checkbox]'

    
//

   //Function for Adding new Facility
    AddFacility(name, adress, phoneNumber, zip, states, tablue ,psite, specialty, cityname )
    
    {
        action.SetText(this.facilityname, name)
        action.SetText(this.address, adress)
        action.SetText(this.cellNumber, phoneNumber)
      //  action.ClickElementBy_Xpath(this.mobileNumber_Countryselection)

        action.SetText(this.zipcode, zip)
    
        action.ClickElement(this.state)

        action.wait()
        const setState = this.selectState + states + this.selectState1;
        action.ClickElementBy_Xpath(setState)

        action.ClickElement(this.tableausite)
        const setTabluesite = this.selectTableausite + tablue + this.selectTableausite1;
        action.ClickElementBy_Xpath(setTabluesite)


        action.ClickElement(this.partnersite)
        var setPartnersite= this.selectPartnersite + psite + this.selectPartnersite1;
        action.ClickLastElement(setPartnersite)
       // cy.xpath(abc).eq(1).click();
       action.ClickElement(this.specialties)
       action.ClickElement_ByContainsText(this.selectSpecialties, specialty)

       //cy.get('body').click()
        action.TabClick(this.tab)

        action.SetText(this.city, cityname)
        action.wait()
        action.ForceEnableElementBy_Xpath(this.save_btn)

    

    }

//Function for Adding new partnersite
UpdateFacility(name)
    
{

    action.ClearText(this.facilityname)
    action.SetText(this.facilityname, name)

    action.ClickElementBy_Xpath(this.update_btn)
    action.wait()
}



}