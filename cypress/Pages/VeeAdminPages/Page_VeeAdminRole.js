import {Action_Class} from "../../Actions/Page_Actions"

const action= new Action_Class

export class VeeAdmin_RolePage{

    rolemanagement_tab = 'div[aria-posinset="2"]'
    addNewRole_btn = ' //span[contains(text(), "Add Role")]'
    roleName_Feilds = 'input[data-placeholder= "Role Name"]'
    save_btn ='//span[contains(text(), " Save ")]'
    rollList = '//li[contains(text(), "1234")]'
    addPermission_btn = '//span[contains(text(), "Add Permission")]'
    checkOnRoll = '//*[@class="vm-heading"]//tr[2]//td[3]//span[@class="mat-checkbox-inner-container mat-checkbox-inner-container-no-side-margin"]'
    delete_Permisson= '//i[contains(text(), "delete")]'
    add_Btn = '//span[text() = "Add"]'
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
      clickNewAddedRole(){
      action.wait()
      action.ClickElementBy_Xpath(this.rollList)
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
        action.ClickElementBy_Xpath(this.checkOnRoll)
       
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