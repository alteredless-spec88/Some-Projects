<template>

  <v-app>
    <v-navigation-drawer v-model="drawer" app clipped flating temporary>
      <v-list dense>
       <v-row class="ma-2 mb-3">
        <v-icon class="mx-4" large>mdi-video</v-icon> 
          <v-toolbar-title class="align-center">
            <span class="title">TrTube</span> 
          </v-toolbar-title>
       </v-row>
      
        <v-list> 
          <v-list-item v-for="item in items" :key="item.icon" link>
            <v-list-item-action>
                <v-icon>{{item.icon}}</v-icon>
              <v-list-item-title>
                {{item.text}}
              </v-list-item-title>
            </v-list-item-action>
          </v-list-item>
        </v-list>
      </v-list>
    </v-navigation-drawer>
  <v-app-bar app clipped-left>
    <v-app-bar-nav-icon @click="drawer=!drawer"/>
    <v-icon class="mx-4" large>mdi-video</v-icon> 
    <v-toolbar-title class="align-center">
    <span class="title">TrTube</span> 
    </v-toolbar-title>
    <v-spacer></v-spacer>
    <v-text-field class="mt-6" solo placeholder="Ara..." single-line append-icon="mdi-magnify" color="green" />
    <v-spacer></v-spacer>
    <v-btn class="ml-0" icon>
      <v-icon>mdi-apps</v-icon>
    </v-btn>
    <v-btn class="ma-2" icon>
      <v-icon>mdi-bell</v-icon>
    </v-btn>
    <div>
      <v-menu v-model="menu" :close-on-content-click="false" :nodge-width="250" offset-x>
        <template v-slot:activator ="{ props }">
          <v-avatar size="40" v-bind="props">
            <img src="/assets/minikpuhu.png" style="width:40px; border-radius:50%;" />
          </v-avatar>
        </template>
          <v-card>
           <v-list>
            <v-list-item>
              <v-list-item-avatar></v-list-item-avatar>
              <v-list-item-content>
              <v-list-item-title>Salih Doğan</v-list-item-title>
              <v-list-item-subtitle>TrTube</v-list-item-subtitle>
              </v-list-item-content>
            </v-list-item>
           </v-list>
           <v-divider/>
            <v-list>
              <v-list-item>
                  <v-list-item-action>
                    <v-icon>mdi-cog</v-icon>
                  </v-list-item-action>
                <v-list-item-title>Ayarlar</v-list-item-title>
              </v-list-item>
            </v-list>
               <v-list>
              <v-list-item>
                  <v-list-item-action>
                    <v-switch v-model="theme" color="purple" />
                  </v-list-item-action>
                <v-list-item-title>Karanlık Tema</v-list-item-title>
              </v-list-item>
            </v-list>
              <v-card-actions>
                <v-spacer />
                <v-btn color="primary" text @click="menu=false">
                  Çıkış Yap
                </v-btn>
              </v-card-actions>
          </v-card> 

      </v-menu>
    </div>
  </v-app-bar>
    <v-main>
      <v-container class="mt-6">
        <v-row class="mb-4">
          <v-col sm="6" md="4" lg="3" xl="2" v-for="(item, index) in 200" :key="index">
            <v-card>
            <v-img heigt="100px" src="@/assets/logo.png" />
            <v-card-text class=""> Number {{item}} </v-card-text>
            <v-card-text class="text--primary"><div>Başlık Alanı</div><div>Başlık İçeriği</div></v-card-text>
            <v-card-actions>
              <v-btn color="deep-purple" text>Kaydet</v-btn>
              <v-btn color="deep-purple" text>Paylaş</v-btn>
            </v-card-actions>
            </v-card>
          </v-col>
        </v-row>
      </v-container>
    </v-main>
  </v-app>
</template>

<script>

export default {
  name: 'App',

  data: () => ({
      
      items:[

      {icon:"mdi-trending-up", text:"Popüler İçerik"},
      {icon:"mdi-youtube-subscription", text:"Abonelikler"},
      {icon:"mdi-history", text:"Geçmiş"},
      {icon:"mdi-playlist-play", text:"Oynatma Listeleri"},
      {icon:"mdi-clock", text:"Daha Sonra İzle"},
    ],


      drawer:false,
      menu: false,
      theme:false,
      }),

      watch:{
      theme:function(next){
        this.$vuetify.theme.global.name = next ? 'dark' : 'light'
        }
      }

}
</script>
