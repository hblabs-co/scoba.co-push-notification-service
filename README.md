# Making PNS scripts executable

1. Clone, copy or download the project folder **push-notification-service** in your desired path on your local machine.
2. Execute `cd bin` to go to **push-notification-service/bin** - where the bin folder is located.
3. Find the whole path where the **bin folder** is located. Execute the command `pwd` in the terminal on **push-notification-service/bin** folder and bekome a route as output like `/Users/your_user/any_path/any_path/push-notification-service/bin`
4. Copy that output in a secure place. That route will be added to the **.bash_profile** file in your HOME directory.
5. Open the **.bash_profile** file with vim editor by executing `vim ~/.bash_profile`.
7. Press **i** key in order to edit the file.
6. Add folling exported vars in order to make the PNS scripts executables.

    ```
        export PATH=$PATH:~/bin
        export PATH=$PATH:/Users/your_user/any_path/any_path/push-notification-service/bin
    ```
7. Make sure the directory `/Users/your_user/any_path/any_path/push-notification-service/bin` is **that one you got** as output after executing `pwd` command, like described in 3 step.
8. After adding the lines press **ESC** key and then **:wq**  in order to save the file. 
9. Execute `source ~/.bash_profile` for applying the **.bash_profile** file edited configs.
10. Run `pns test` for testing if all works correctly. As output should comes **PNS Scripts installed successfully**. If it doesnt work, try to open a new terminal window and run `pns test` again.

# PNS Scripts

1. `pns test` test if the pns scripts were installed. as output should appear **PNS Scripts installed successfully**.
2. `pns run dev` starts a docker container in **development mode**. It also creates the dev container, from a builded pns_dev image, if it wasn´t created before. If the production container is running on same machine, this command stops the production container in order to make sure that just the dev container make use of ports `3000` and `8081`.
3. `pns run prod` starts a docker container in **production mode**. It also creates the prod container, from a builded pns_prod image, if it wasn´t created before. If the development container is running on same machine, this command stops the development container in order to make sure that just the prod container make use of ports `3000` and `8081`.


# Development MODE

In Dev mode you can access to the app through following links:
1. Secure Connection >> https://localhost:3000
2. Secure Connection >> https://YOUR_MACHINE_LOCAL_IP_HERE:3000 for remote access from other PCs on the same network.
3. HTTP Connection >> http://localhost:8081
4. HTTP Connection >> http://YOUR_MACHINE_LOCAL_IP_HERE:8081 for remote access from other PCs on the same network.

HTTP connections are automatically redirected to HTTPS secure connections on port `3000`. If you have installed a HTTPS Certificate for a custom domain, you should accept the warning messages of insecure connections displayed on theq browser.

# DOCS

1. [React Skylight Modal](http://marcio.github.io/react-skylight/)