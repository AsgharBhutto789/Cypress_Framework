import { afterEach } from "mocha"
import {Action_Class} from "../../Actions/Page_Actions"


const action= new Action_Class


  
export class VeeAdmin_RolePage{

    rolemanagement_tab = 'div[aria-posinset="2"]'
    addNewRole_btn = ' //span[contains(text(), "Add Role")]'
    roleName_Feilds = 'input[data-placeholder= "Role Name"]'
    save_btn ='//span[contains(text(), " Save ")]'
    rollList = '//li[text()="'
    rolllist1= '"]'
    addPermission_btn = '//span[contains(text(), "Add Permission")]'
    checkOnRoll = '//input[@type ="checkbox" and @value ="2"]'
    delete_Permisson= '//i[contains(text(), "delete")]'
    add_Btn = '//span[text() = "Add"]'
    permissionName ='//td[text() = "View Specialist Schedule"]'
    GridEmpty = '//*[text() = " No permission added "]'
    //Function for Navigating to Veedoc Url

  
  
 
  
    clickOnrole_tab()
    {
              action.wait()
        action.ClickElement(this.rolemanagement_tab)
      }

    clickaddRole(){
            action.wait()
            action.ClickElementBy_Xpath(this.addNewRole_btn)
        
            }
      clickNewAddedRole(rollname) {
        
      action.wait()
    
      const roll= this.rollList + rollname + this.rolllist1
      
      action.ClickElementBy_Xpath(roll )
     }
     
    addRole(roleName)
    {
     
      action.SetText(this.roleName_Feilds, roleName)     
    }

    clickOnSave(){
        action.wait()

        action.ClickElementBy_Xpath(this.save_btn)    
        }
     clickOnAddPermission(){
       action.wait()
       action.ClickElementBy_Xpath(this.addPermission_btn)
      
       }

       checkOnPermission(){
        action.wait()
        action.ForceEnableElementBy_Xpath(this.checkOnRoll)
       
        }

       clickOnAddNew(){
        action.wait()
        action.ClickElementBy_Xpath(this.add_Btn)
       
        }

        clickOndelete()
       {
   
           action.wait()
           
           action.ClickElementBy_Xpath(this.delete_Permisson)      
           }

}